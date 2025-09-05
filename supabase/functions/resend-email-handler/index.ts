/**
 * Resend Email Handler エッジファンクション
 * ユーザーIDを受け取ってuser_settings.emailを参照してメール送信
 * 送信キュー（notificationsテーブル）を使用してリトライ・レートリミット対応
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { supabaseService } from '../_shared/supabase.ts';
import type { Json } from '../types.ts';
import { 
  getUserEmailAddress,  
  checkRateLimit,
  sendEmailViaResend,
  type EmailRequest
} from '../_shared/email.ts';
import { corsHeaders, createErrorResponse, createSuccessResponse } from '../_shared/cors.ts';
import { EMAIL_RETRY, NOTIFICATION_STATUS, EMAIL_TYPE } from '../_shared/constants.ts';
import { 
  beforeEmailSend, 
  afterEmailSend, 
  handleEmailError
} from './custom-code.ts';

// EmailRequest型は_shared/email.tsからインポート済み

// 通知レコード型定義（実際のテーブル構造に合わせる）
interface NotificationRecord {
  id: string;
  to_user_id: string;
  subject: string;
  html_body: string;
  is_sent: boolean | null;
  sent_at: string | null;
  to_admin: boolean;
  scheduled_send_time: string | null;
  created_at: string | null;
  updated_at: string | null;
}

// getUserEmailAddress関数は_shared/email.tsからインポート済み

import { EMAIL_DEFAULTS } from '../_shared/constants.ts';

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
      to_user_id: request.userId,
      subject: request.subject,
      html_body: request.html,
      email_type: 'transactional',
      status: 'pending',
      priority: 'normal',
      retry_count: 0,
      max_retries: 3,
      rate_limit_key: rateLimitKey,
      metadata: {
        text: request.text,
        tags: request.tags
      }
    };

    const { data, error } = await supabaseService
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
    // 処理対象の通知を取得（未送信の通知）
    const { data: notifications, error } = await supabaseService
      .from('notifications')
      .select('*')
      .eq('is_sent', false)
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
        // メール送信
        const result = await sendEmailFromNotification(notification);
        
        if (result.success) {
          // 送信成功
          await supabaseService
            .from('notifications')
            .update({
              is_sent: true,
              sent_at: new Date().toISOString()
            })
            .eq('id', notification.id);
          processed++;
        } else {
          // 送信失敗（ログのみ、リトライなし）
          console.error(`メール送信失敗 (ID: ${notification.id}):`, result.error);
          errors++;
        }

      } catch (error) {
        console.error(`通知処理エラー (ID: ${notification.id}):`, error);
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
    // ユーザーのメールアドレスを取得
    const userEmail = await getUserEmailAddress(notification.to_user_id);
    if (!userEmail) {
      return { success: false, error: 'ユーザーのメールアドレスが見つかりません' };
    }

    // カスタムコード: 送信前処理
    const request: EmailRequest = {
      userId: notification.to_user_id,
      to: userEmail,
      subject: notification.subject,
      html: notification.html_body,
      text: '',
      tags: {}
    };

    const preProcessResult = await beforeEmailSend(request);
    if (!preProcessResult.shouldSend) {
      return { success: false, error: preProcessResult.reason || '送信がキャンセルされました' };
    }

    // メール送信
    const result = await sendEmailViaResend({
      from: `${EMAIL_DEFAULTS.FROM_NAME} <${EMAIL_DEFAULTS.FROM_DOMAIN}>`,
      to: userEmail,
      subject: notification.subject,
      html: notification.html_body,
      text: '',
      replyTo: EMAIL_DEFAULTS.REPLY_TO,
      tags: {}
    });

    if (!result.success) {
      throw new Error(result.error || 'メール送信に失敗しました');
    }

    // カスタムコード: 送信後処理
    await afterEmailSend(request, result.messageId!, true);

    return { 
      success: true, 
      messageId: result.messageId,
      error: undefined 
    };

  } catch (error) {
    console.error('メール送信エラー:', error);
    
    // ユーザーのメールアドレスを再取得
    const userEmail = await getUserEmailAddress(notification.to_user_id);
    
    // カスタムコード: エラー処理
    const request: EmailRequest = {
      userId: notification.to_user_id,
      to: userEmail || '',
      subject: notification.subject,
      html: notification.html_body,
      text: '',
      tags: {}
    };
    await handleEmailError(request, error);

    return { 
      success: false, 
      error: error instanceof Error ? error.message : '不明なエラーが発生しました' 
    };
  }
}

// 送信失敗処理（簡素化）
async function handleSendFailure(notification: NotificationRecord, errorMessage: string) {
  // エラーログのみ（リトライ機能は削除）
  console.error(`メール送信失敗 (ID: ${notification.id}):`, errorMessage);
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
        return createErrorResponse('userId, subject, html は必須です', 400);
      }

      // 送信キューに追加
      const queueResult = await addToQueue(emailRequest);
      
      if (queueResult.success) {
        return createSuccessResponse({
          success: true,
          queueId: queueResult.queueId,
          message: 'メール送信をキューに追加しました'
        });
      } else {
        return createErrorResponse(queueResult.error || 'キュー追加に失敗しました', 500);
      }

    } else if (action === 'process') {
      // キュー処理（バッチ処理用）
      const result = await processQueue();
      
      return createSuccessResponse({
        success: true,
        processed: result.processed,
        errors: result.errors,
        message: `処理完了: ${result.processed}件送信, ${result.errors}件エラー`
      });

    } else {
      return createErrorResponse('無効なアクションです', 400);
    }

  } catch (error) {
    console.error('エッジファンクションエラー:', error);
    return createErrorResponse('サーバーエラーが発生しました', 500);
  }
});

/*
supabase functions deploy resend-email-handler
*/