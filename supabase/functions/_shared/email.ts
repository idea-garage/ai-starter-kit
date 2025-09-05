/**
 * メール送信共通処理
 */

import { Resend } from 'https://esm.sh/resend@2.0.0';
import { EMAIL_DEFAULTS, EMAIL_RATE_LIMIT, EMAIL_RETRY, type Environment } from './constants.ts';
import { supabaseService } from './supabase.ts';

// Resend API設定
const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');

if (!RESEND_API_KEY) {
  throw new Error('Resend設定が不足しています: RESEND_API_KEY');
}

// Resendクライアント初期化
export const resend = new Resend(RESEND_API_KEY);

// メール送信リクエスト型定義
export interface EmailRequest {
  userId: string;
  to?: string;
  subject: string;
  html: string;
  text?: string;
  tags?: Record<string, string>;
}

// メール送信結果型定義
export interface EmailResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

// 環境設定を取得
export function getEnvironment(): Environment {
  return (Deno.env.get('ENVIRONMENT') || 'test') as Environment;
}


// ユーザーのメールアドレスを取得
export async function getUserEmailAddress(userId: string): Promise<string | null> {
  try {
    const { data: userSettings, error } = await supabaseService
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

// レートリミットチェック
export async function checkRateLimit(userId: string, rateLimitKey: string): Promise<boolean> {
  try {
    const env = getEnvironment();
    const config = env === 'production' 
      ? EMAIL_RATE_LIMIT.PRODUCTION 
      : EMAIL_RATE_LIMIT.TEST;

    if (!config.MAX_REQUESTS) {
      return true; // 制限なし
    }

    const { count } = await supabaseService
      .from('notifications')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('rate_limit_key', rateLimitKey);

    return (count || 0) < config.MAX_REQUESTS;
  } catch (error) {
    console.error('レートリミットチェックエラー:', error);
    return true; // エラー時は制限を緩和
  }
}

// メール送信（Resend API）
export async function sendEmailViaResend(emailData: {
  from: string;
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  tags?: Record<string, string>;
}): Promise<EmailResult> {
  try {
    const { data, error } = await resend.emails.send({
      from: emailData.from,
      to: [emailData.to],
      subject: emailData.subject,
      html: emailData.html,
      text: emailData.text,
      reply_to: emailData.replyTo,
      tags: emailData.tags ? Object.entries(emailData.tags).map(([key, value]) => ({ name: key, value })) : []
    });

    if (error) {
      throw new Error(`Resend API error: ${error.message}`);
    }

    return { 
      success: true, 
      messageId: data?.id,
      error: undefined 
    };

  } catch (error) {
    console.error('Resend API error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error occurred' 
    };
  }
}

// テスト環境でのメール送信制御
export function shouldSendEmail(): boolean {
  const env = getEnvironment();
  return env === 'production';
}
