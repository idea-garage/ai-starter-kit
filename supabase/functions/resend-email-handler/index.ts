/**
 * Resend Email Handler エッジファンクション
 * ユーザーIDを受け取ってuser_settings.emailを参照してメール送信
 * カスタムコードで開発環境に応じたロジックを包含
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'supabase';
import { 
  getEnvironmentConfig, 
  getTableName, 
  getEmailSettings, 
  beforeEmailSend, 
  afterEmailSend, 
  handleEmailError 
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

    // email_notificationが設定されている場合はそれを使用
    if (userSettings.email_notification) {
      return userSettings.email_notification;
    }

    // email_notificationがない場合はemailを使用
    if (userSettings.email) {
      return userSettings.email;
    }

    return null;
  } catch (error) {
    console.error('メールアドレス取得エラー:', error);
    return null;
  }
}

// ユーザーのメール設定を取得（カスタムコードを使用）
async function getUserEmailSettings(userId: string): Promise<{
  fromName?: string;
  fromDomain?: string;
  replyTo?: string;
}> {
  try {
    const tableName = getTableName('user_settings');
    const { data: userSettings, error } = await supabase
      .from(tableName)
      .select('email_from_name, email_from_domain, email_reply_to')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('メール設定取得エラー:', error);
      return {};
    }

    // カスタムコードで環境に応じた設定を適用
    return getEmailSettings(userSettings, config);
  } catch (error) {
    console.error('メール設定取得エラー:', error);
    return {};
  }
}

// Resend APIでメール送信
async function sendEmailViaResend(emailData: {
  from: string;
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  tags?: Record<string, string>;
}): Promise<{ success: boolean; messageId?: string; error?: string }> {
  if (!RESEND_API_KEY) {
    return { success: false, error: 'Resend API key is missing' };
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(emailData)
    });

    if (!response.ok) {
      const errorData = await response.json();
      return { success: false, error: `Resend API error: ${errorData.message}` };
    }

    const result = await response.json();
    return { success: true, messageId: result.id };
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

// メール送信履歴を記録（カスタムコードを使用）
async function logEmailSent(
  userId: string,
  emailData: EmailRequest,
  result: { success: boolean; messageId?: string; error?: string }
): Promise<void> {
  // カスタムコードの後処理を実行
  await afterEmailSend(userId, emailData, result, supabase, config);
}

// メイン処理
serve(async (req) => {
  // CORS対応
  if (req.method === 'OPTIONS') {
    return new Response('ok', {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
      }
    });
  }

  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  try {
    const emailRequest: EmailRequest = await req.json();

    // 必須パラメータの検証
    if (!emailRequest.userId || !emailRequest.subject || !emailRequest.html) {
      return new Response(
        JSON.stringify({ error: 'userId, subject, htmlは必須です' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 送信先メールアドレスを決定
    let recipientEmail = emailRequest.to;
    if (!recipientEmail) {
      recipientEmail = await getUserEmailAddress(emailRequest.userId);
      if (!recipientEmail) {
        return new Response(
          JSON.stringify({ error: 'ユーザーのメールアドレスが見つかりません' }),
          { status: 404, headers: { 'Content-Type': 'application/json' } }
        );
      }
    }

    // ユーザーのメール設定を取得
    const emailSettings = await getUserEmailSettings(emailRequest.userId);

    // 送信者情報を構築
    const fromName = emailRequest.fromName || emailSettings.fromName;
    const fromDomain = emailRequest.fromDomain || emailSettings.fromDomain;
    const fromEmail = `${fromName} <${fromDomain}>`;

    // メール送信データを構築
    const emailData = {
      from: fromEmail,
      to: recipientEmail,
      subject: emailRequest.subject,
      html: emailRequest.html,
      text: emailRequest.text,
      replyTo: emailRequest.replyTo || emailSettings.replyTo,
      tags: emailRequest.tags,
      fromName,
      fromDomain
    };

    // カスタムコードの前処理を実行
    const preProcessResult = await beforeEmailSend(emailRequest.userId, emailData, supabase, config);
    
    if (!preProcessResult.shouldSend) {
      if (preProcessResult.error) {
        return new Response(
          JSON.stringify({ error: preProcessResult.error }),
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }
      
      // 開発環境でスキップされた場合
      return new Response(
        JSON.stringify({
          success: true,
          messageId: 'dev-skipped',
          recipient: recipientEmail,
          message: '開発環境: メール送信をスキップしました'
        }),
        { 
          status: 200,
          headers: { 
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
          }
        }
      );
    }

    // 修正されたデータを使用
    const finalEmailData = preProcessResult.modifiedData || emailData;

    // Resend APIでメール送信
    const result = await sendEmailViaResend(finalEmailData);

    // 送信履歴を記録
    await logEmailSent(emailRequest.userId, emailRequest, result);

    if (result.success) {
      return new Response(
        JSON.stringify({
          success: true,
          messageId: result.messageId,
          recipient: recipientEmail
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
        JSON.stringify({
          success: false,
          error: result.error
        }),
        { 
          status: 500,
          headers: { 
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
          }
        }
      );
    }

  } catch (error) {
    console.error('メール送信エラー:', error);
    
    // カスタムコードでエラーハンドリング
    const errorInfo = handleEmailError(error, config);
    
    return new Response(
      JSON.stringify({
        success: false,
        error: errorInfo.message,
        shouldRetry: errorInfo.shouldRetry,
        environment: config.environment
      }),
      { 
        status: 500,
        headers: { 
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        }
      }
    );
  }
});
