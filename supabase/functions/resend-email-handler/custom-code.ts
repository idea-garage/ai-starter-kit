/**
 * Resend Email Handler カスタムコード
 * シンプルな環境管理とカスタムロジック
 */

import { EMAIL_RATE_LIMIT, type Environment } from '../_shared/constants.ts';
import { supabaseService } from '../_shared/supabase.ts';

// レート制限チェック
export async function checkRateLimit(
  userId: string, 
  rateLimitKey: string
): Promise<boolean> {
  try {
    const env = (Deno.env.get('ENVIRONMENT') || 'test') as Environment;
    const config = env === 'production' 
      ? EMAIL_RATE_LIMIT.PRODUCTION 
      : EMAIL_RATE_LIMIT.TEST;

    const { count } = await supabaseService
      .from('notifications')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('rate_limit_key', rateLimitKey);

    return (count || 0) < config.MAX_REQUESTS;
  } catch (error) {
    console.error('レート制限チェックエラー:', error);
    return true; // エラー時は制限を緩和
  }
}

// メール送信前のカスタム処理
export async function beforeEmailSend(
  request: any
): Promise<{ shouldSend: boolean; reason?: string }> {
  try {
    // 実際のメール送信が必要かチェック（テスト環境ではスキップ）
    const env = Deno.env.get('ENVIRONMENT') || 'test';
    const shouldSend = env === 'production';
    if (!shouldSend) {
      console.log('開発環境: メール送信をスキップ', request);
      return { 
        shouldSend: false,
        reason: '開発環境: メール送信をスキップしました'
      };
    }
    
    return {
      shouldSend: true
    };
  } catch (error) {
    console.error('メール送信前処理エラー:', error);
    return {
      shouldSend: false,
      reason: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

// メール送信後のカスタム処理
export async function afterEmailSend(
  request: any,
  messageId: string,
  success: boolean
): Promise<void> {
  try {
    // ログ出力（テスト環境では詳細ログ）
    const env = Deno.env.get('ENVIRONMENT') || 'test';

    console.log('メール送信完了:', {
      userId: request.userId,
      messageId,
      success,
      recipient: request.to
    });

  } catch (error) {
    console.error('メール送信後処理エラー:', error);
  }
}

// メール履歴の記録（notificationsテーブル用）
export async function logEmailHistory(
  userId: string,
  emailData: any,
  result: { success: boolean; messageId?: string; error?: string }
): Promise<void> {
  try {
    await supabaseService
      .from('notifications')
      .insert({
        user_id: userId,
        type: 'email',
        resend_email_id: result.messageId || null,
        recipient_email: emailData.to,
        subject: emailData.subject,
        content: emailData.html,
        email_type: 'html',
        status: result.success ? 'sent' : 'failed',
        error_message: result.error || null,
        sent_at: result.success ? new Date().toISOString() : null,
        metadata: {
          from_name: emailData.fromName,
          from_domain: emailData.fromDomain,
          reply_to: emailData.replyTo
        }
      });
  } catch (error) {
    console.error('メール履歴記録エラー:', error);
  }
}

// メール統計の更新（DB集計で済むため削除）
export async function updateEmailStats(
  userId: string,
  success: boolean
): Promise<void> {
  // 統計はnotificationsテーブルから集計で取得するため、個別更新は不要
  console.log('統計更新:', { userId, success });
}

// エラーハンドリングのカスタマイズ
export async function handleEmailError(
  request: any,
  error: any
): Promise<void> {
  try {
    console.error('メール送信エラー:', {
      userId: request.userId,
      error: error.message,
      recipient: request.to
    });

  } catch (err) {
    console.error('エラーハンドリングエラー:', err);
  }
}
