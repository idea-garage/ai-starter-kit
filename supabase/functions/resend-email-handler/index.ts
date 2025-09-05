/**
 * Resend Email Handler エッジファンクション
 * ユーザーIDを受け取ってuser_settings.emailを参照してメール送信
 * 送信キュー（notificationsテーブル）を使用してリトライ・レートリミット対応
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'supabase';
import { getEnvironmentConfig, getEmailSettings } from './config.ts';
import { 
  beforeEmailSend, 
  afterEmailSend, 
  handleEmailError,
  checkRateLimit
} from './custom-code.ts';

// Supabase設定
const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Resend API設定
const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');

// 環境設定を取得
const config = getEnvironmentConfig();

// メール送信リクエスト型定義
interface EmailRequest {
  userId: string;
  to?: string; // オプション: 特定のメールアドレス指定
  subject: string;
  html: string;
  text?: string;
  fromName?: string; // カスタム送信者名
  fromDomain?: string; // カスタムドメイン
  replyTo?: string;
  tags?: Record<string, string>;
}

// 通知レコード型定義
interface NotificationRecord {
  id: string;
  user_id: string;
  type: string;
  recipient_email: string;
  recipient_name?: string;
  subject: string;
  content: string;
  email_type: string;
  status: string;
  priority: string;
  retry_count: number;
  max_retries: number;
  retry_at?: string;
  rate_limit_key?: string;
  metadata: any;
}

// ユーザーのメールアドレスを取得
async function getUserEmailAddress(userId: string): Promise<string | null> {
  try {
    const { data: userSettings, error } = await supabase
      .from('user_settings')
      .select('email, email_notification')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('user_settings取得エラー:', error);
      return null;
    }

    if (userSettings && userSettings.email_notification === 'enabled') {
      return userSettings.email;
    }

    return null;
  } catch (error) {
    console.error('メールアドレス取得エラー:', error);
    return null;
  }
}

// 送信キューに追加
async function addToQueue(request: EmailRequest): Promise<{ success: boolean; queueId?: string; error?: string }> {
  try {
    // ユーザーのメールアドレスを取得
    const userEmail = await getUserEmailAddress(request.userId);
    if (!userEmail) {
      return { success: false, error: 'ユーザーのメールアドレスが見つかりません' };
    }

    // 送信先を決定
    const recipientEmail = request.to || userEmail;

    // レートリミットキー生成（ユーザーID + 時間枠）
    const now = new Date();
    const timeWindow = Math.floor(now.getTime() / (60 * 1000)); // 1分枠
    const rateLimitKey = `${request.userId}_${timeWindow}`;

    // 通知レコード作成
    const notificationData = {
      user_id: request.userId,
      type: 'email',
      recipient_email: recipientEmail,
      recipient_name: request.tags?.recipient_name,
      subject: request.subject,
      content: request.html,
      email_type: 'html',
      status: 'pending',
      priority: request.tags?.priority || 'normal',
      retry_count: 0,
      max_retries: 3,
      rate_limit_key: rateLimitKey,
      metadata: {
        text: request.text,
        fromName: request.fromName,
        fromDomain: request.fromDomain,
        replyTo: request.replyTo,
        tags: request.tags
      }
    };

    const { data, error } = await supabase
      .from('notifications')
      .insert(notificationData)
      .select('id')
      .single();

    if (error) {
      throw new Error(`キュー追加エラー: ${error.message}`);
    }

    return { 
      success: true, 
      queueId: data.id,
      error: undefined 
    };

  } catch (error) {
    console.error('キュー追加エラー:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : '不明なエラーが発生しました' 
    };
  }
}

// 送信キューから処理
async function processQueue(): Promise<{ processed: number; errors: number }> {
  let processed = 0;
  let errors = 0;

  try {
    // 処理対象の通知を取得（pending, retry状態で、retry_atが現在時刻以前）
    const now = new Date().toISOString();
    const { data: notifications, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('type', 'email')
      .in('status', ['pending', 'retry'])
      .or(`retry_at.is.null,retry_at.lte.${now}`)
      .order('priority', { ascending: false })
      .order('created_at', { ascending: true })
      .limit(10); // 一度に処理する件数を制限

    if (error) {
      console.error('キュー取得エラー:', error);
      return { processed: 0, errors: 1 };
    }

    if (!notifications || notifications.length === 0) {
      return { processed: 0, errors: 0 };
    }

    // 各通知を処理
    for (const notification of notifications) {
      try {
        // レートリミットチェック
        const rateLimitPassed = await checkRateLimit(notification.user_id, notification.rate_limit_key);
        if (!rateLimitPassed) {
          // レートリミットに引っかかった場合、retry_atを更新
          const retryAt = new Date(Date.now() + 60 * 1000).toISOString(); // 1分後
          await supabase
            .from('notifications')
            .update({ retry_at: retryAt })
            .eq('id', notification.id);
          continue;
        }

        // ステータスをprocessingに更新
        await supabase
          .from('notifications')
          .update({ status: 'processing' })
          .eq('id', notification.id);

        // メール送信
        const result = await sendEmailFromNotification(notification);
        
        if (result.success) {
          // 送信成功
          await supabase
            .from('notifications')
            .update({
              status: 'sent',
              sent_at: new Date().toISOString(),
              resend_email_id: result.messageId,
              error_message: null
            })
            .eq('id', notification.id);
          processed++;
        } else {
          // 送信失敗
          await handleSendFailure(notification, result.error || '送信失敗');
          errors++;
        }

      } catch (error) {
        console.error(`通知処理エラー (ID: ${notification.id}):`, error);
        await handleSendFailure(notification, error instanceof Error ? error.message : '不明なエラー');
        errors++;
      }
    }

  } catch (error) {
    console.error('キュー処理エラー:', error);
    errors++;
  }

  return { processed, errors };
}

// 通知からメール送信
async function sendEmailFromNotification(notification: NotificationRecord): Promise<{ success: boolean; messageId?: string; error?: string }> {
  try {
    // カスタムコード: 送信前処理
    const request: EmailRequest = {
      userId: notification.user_id,
      to: notification.recipient_email,
      subject: notification.subject,
      html: notification.content,
      text: notification.metadata?.text,
      fromName: notification.metadata?.fromName,
      fromDomain: notification.metadata?.fromDomain,
      replyTo: notification.metadata?.replyTo,
      tags: notification.metadata?.tags
    };

    const preProcessResult = await beforeEmailSend(request);
    if (!preProcessResult.shouldSend) {
      return { success: false, error: preProcessResult.reason || '送信がキャンセルされました' };
    }

    // Resendクライアント初期化
    const resend = new Resend(RESEND_API_KEY);

    // 送信者設定を取得
    const emailSettings = await getEmailSettings(notification.user_id);

    // メール送信
    const { data, error } = await resend.emails.send({
      from: `${emailSettings.fromName} <${emailSettings.fromDomain}>`,
      to: [notification.recipient_email],
      subject: config.emailContent.prefix + notification.subject,
      html: notification.content,
      text: notification.metadata?.text,
      reply_to: emailSettings.replyTo,
      tags: notification.metadata?.tags || []
    });

    if (error) {
      throw new Error(`Resend API エラー: ${error.message}`);
    }

    // カスタムコード: 送信後処理
    await afterEmailSend(request, data?.id, true);

    return { 
      success: true, 
      messageId: data?.id,
      error: undefined 
    };

  } catch (error) {
    console.error('メール送信エラー:', error);
    
    // カスタムコード: エラー処理
    const request: EmailRequest = {
      userId: notification.user_id,
      to: notification.recipient_email,
      subject: notification.subject,
      html: notification.content,
      text: notification.metadata?.text,
      fromName: notification.metadata?.fromName,
      fromDomain: notification.metadata?.fromDomain,
      replyTo: notification.metadata?.replyTo,
      tags: notification.metadata?.tags
    };
    await handleEmailError(request, error);

    return { 
      success: false, 
      error: error instanceof Error ? error.message : '不明なエラーが発生しました' 
    };
  }
}

// 送信失敗処理
async function handleSendFailure(notification: NotificationRecord, errorMessage: string) {
  const newRetryCount = notification.retry_count + 1;
  
  if (newRetryCount >= notification.max_retries) {
    // 最大リトライ回数に達した場合
    await supabase
      .from('notifications')
      .update({
        status: 'failed',
        error_message: errorMessage,
        retry_count: newRetryCount
      })
      .eq('id', notification.id);
  } else {
    // リトライする場合
    const retryDelay = Math.pow(2, newRetryCount) * 60 * 1000; // 指数バックオフ（分単位）
    const retryAt = new Date(Date.now() + retryDelay).toISOString();
    
    await supabase
      .from('notifications')
      .update({
        status: 'retry',
        retry_count: newRetryCount,
        retry_at: retryAt,
        error_message: errorMessage
      })
      .eq('id', notification.id);
  }
}

// メイン処理
serve(async (req) => {
  // CORS対応
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { action, ...requestData } = await req.json();

    if (action === 'send') {
      // メール送信リクエスト
      const emailRequest: EmailRequest = requestData;
      
      if (!emailRequest.userId || !emailRequest.subject || !emailRequest.html) {
        return new Response(
          JSON.stringify({ error: 'userId, subject, html は必須です' }),
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }

      // 送信キューに追加
      const queueResult = await addToQueue(emailRequest);
      
      if (queueResult.success) {
        return new Response(
          JSON.stringify({
            success: true,
            queueId: queueResult.queueId,
            message: 'メール送信をキューに追加しました'
          }),
          { 
            status: 200,
            headers: { 
              'Content-Type': 'application/json',
              'Access-Control-Allow-Origin': '*'
            }
          }
        );
      } else {
        return new Response(
          JSON.stringify({ error: queueResult.error }),
          { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
      }

    } else if (action === 'process') {
      // キュー処理（バッチ処理用）
      const result = await processQueue();
      
      return new Response(
        JSON.stringify({
          success: true,
          processed: result.processed,
          errors: result.errors,
          message: `処理完了: ${result.processed}件送信, ${result.errors}件エラー`
        }),
        { 
          status: 200,
          headers: { 
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
          }
        }
      );

    } else {
      return new Response(
        JSON.stringify({ error: '無効なアクションです' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

  } catch (error) {
    console.error('エッジファンクションエラー:', error);
    return new Response(
      JSON.stringify({ error: 'サーバーエラーが発生しました' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
});