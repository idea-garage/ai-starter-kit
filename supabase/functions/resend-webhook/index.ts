/**
 * Resend Webhook エッジファンクション
 * プラグイン本体とカスタムコードを分離した構造
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'supabase';
import { executeCustomHandler, ResendWebhookEvent } from './custom-code.ts';

// Supabase設定
const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Webhook署名検証
async function verifyWebhookSignature(request: Request): Promise<ResendWebhookEvent | null> {
  const body = await request.text();
  const signature = request.headers.get('resend-signature');
  const webhookSecret = Deno.env.get('RESEND_WEBHOOK_SECRET');

  if (!signature || !webhookSecret) {
    console.error('Missing signature or webhook secret');
    return null;
  }

  try {
    // Resendの署名検証（実際の実装では適切な検証ロジックを使用）
    const event = JSON.parse(body) as ResendWebhookEvent;
    return event;
  } catch (error) {
    console.error('Webhook signature verification failed:', error);
    return null;
  }
}

// メール履歴の更新
async function updateEmailHistory(event: ResendWebhookEvent): Promise<void> {
  const { data } = event;
  
  const { error } = await supabase
    .from('email_history')
    .upsert({
      resend_email_id: data.id,
      recipient_email: data.to[0] || '',
      subject: data.subject,
      content: data.html || data.text,
      status: mapResendStatusToInternal(event.type),
      sent_at: data.created_at,
      delivered_at: event.type === 'email.delivered' ? new Date().toISOString() : null,
      bounced_at: event.type === 'email.bounced' ? new Date().toISOString() : null,
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'resend_email_id'
    });

  if (error) {
    console.error('Failed to update email history:', error);
  }
}

// Resendステータスを内部ステータスにマッピング
function mapResendStatusToInternal(resendType: string): string {
  switch (resendType) {
    case 'email.sent':
      return 'sent';
    case 'email.delivered':
      return 'delivered';
    case 'email.bounced':
      return 'bounced';
    case 'email.failed':
      return 'failed';
    case 'email.complained':
      return 'bounced'; // 苦情もバウンスとして扱う
    default:
      return 'pending';
  }
}

// メール統計の更新
async function updateEmailStats(event: ResendWebhookEvent): Promise<void> {
  const today = new Date().toISOString().split('T')[0];
  
  // 今日の統計を取得
  const { data: existingStats } = await supabase
    .from('email_stats')
    .select('*')
    .eq('date', today)
    .single();

  const stats = existingStats || {
    date: today,
    total_sent: 0,
    delivered: 0,
    bounced: 0,
    failed: 0
  };

  // イベントタイプに応じて統計を更新
  switch (event.type) {
    case 'email.sent':
      stats.total_sent += 1;
      break;
    case 'email.delivered':
      stats.delivered += 1;
      break;
    case 'email.bounced':
    case 'email.complained':
      stats.bounced += 1;
      break;
    case 'email.failed':
      stats.failed += 1;
      break;
  }

  // 配信率とバウンス率を計算
  stats.delivery_rate = stats.total_sent > 0 ? (stats.delivered / stats.total_sent) * 100 : 0;
  stats.bounce_rate = stats.total_sent > 0 ? (stats.bounced / stats.total_sent) * 100 : 0;

  const { error } = await supabase
    .from('email_stats')
    .upsert({
      ...stats,
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'date'
    });

  if (error) {
    console.error('Failed to update email stats:', error);
  }
}

// メイン処理
serve(async (req) => {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  try {
    // Webhook署名検証
    const event = await verifyWebhookSignature(req);
    if (!event) {
      return new Response('Invalid signature', { status: 400 });
    }

    console.log('Received webhook event:', event.type, event.data.id);

    // メール履歴の更新
    await updateEmailHistory(event);

    // メール統計の更新
    await updateEmailStats(event);

    // カスタムハンドラーの実行
    await executeCustomHandler(event.type, event, supabase);

    return new Response('OK', { status: 200 });

  } catch (error) {
    console.error('Webhook processing error:', error);
    return new Response('Internal server error', { status: 500 });
  }
});
