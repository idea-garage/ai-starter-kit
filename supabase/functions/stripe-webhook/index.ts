/**
 * Stripe Webhook エッジファンクション
 * プラグイン本体とカスタムコードを分離した構造
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'supabase';
import Stripe from 'stripe';
import { stripe } from '../_shared/stripe.ts';
import { executeCustomHandler } from './custom-code.ts';

// Supabase設定
const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Stripe Webhook署名検証
async function verifyWebhookSignature(request: Request): Promise<Stripe.Event | null> {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');
  const webhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET');

  if (!signature || !webhookSecret) {
    console.error('Missing signature or webhook secret');
    return null;
  }

  try {
    const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    return event;
  } catch (error) {
    console.error('Webhook signature verification failed:', error);
    return null;
  }
}

// 決済履歴の更新
async function updatePaymentHistory(event: Stripe.Event): Promise<void> {
  const paymentIntent = event.data.object as Stripe.PaymentIntent;
  
  const { error } = await supabase
    .from('stripe_payments')
    .upsert({
      stripe_payment_intent_id: paymentIntent.id,
      stripe_customer_id: paymentIntent.customer as string,
      amount: paymentIntent.amount,
      currency: paymentIntent.currency,
      status: paymentIntent.status,
      description: paymentIntent.description,
      metadata: paymentIntent.metadata,
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'stripe_payment_intent_id'
    });

  if (error) {
    console.error('Failed to update payment history:', error);
  }
}

// サブスクリプション情報の更新
async function updateSubscription(event: Stripe.Event): Promise<void> {
  const subscription = event.data.object as Stripe.Subscription;
  
  // user_settingsから顧客IDでユーザーIDを取得
  const { data: userSettings } = await supabase
    .from('user_settings')
    .select('id')
    .eq('stripe_customer_id', subscription.customer as string)
    .single();

  if (!userSettings) {
    console.error('User not found for customer:', subscription.customer);
    return;
  }

  const { error } = await supabase
    .from('user_subscriptions')
    .upsert({
      stripe_subscription_id: subscription.id,
      user_id: userSettings.id,
      stripe_customer_id: subscription.customer as string,
      price_id: subscription.items.data[0]?.price.id || '',
      status: subscription.status,
      current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
      current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
      cancel_at_period_end: subscription.cancel_at_period_end,
      canceled_at: subscription.canceled_at ? new Date(subscription.canceled_at * 1000).toISOString() : null,
      metadata: subscription.metadata,
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'stripe_subscription_id'
    });

  if (error) {
    console.error('Failed to update subscription:', error);
  }
}

// 顧客情報の更新
async function updateCustomer(event: Stripe.Event): Promise<void> {
  const customer = event.data.object as Stripe.Customer;
  
  // user_settingsのstripe_customer_idを更新
  const { error } = await supabase
    .from('user_settings')
    .update({
      stripe_customer_id: customer.id,
      email: customer.email,
      updated_at: new Date().toISOString()
    })
    .eq('stripe_customer_id', customer.id);

  if (error) {
    console.error('Failed to update customer:', error);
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

    console.log('Received webhook event:', event.type, event.id);

    // イベントタイプに応じた処理
    switch (event.type) {
      case 'payment_intent.succeeded':
      case 'payment_intent.payment_failed':
      case 'payment_intent.canceled':
        await updatePaymentHistory(event);
        break;

      case 'customer.subscription.created':
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted':
        await updateSubscription(event);
        break;

      case 'customer.created':
      case 'customer.updated':
        await updateCustomer(event);
        break;

      default:
        console.log('Unhandled event type:', event.type);
    }

    // カスタムハンドラーの実行
    await executeCustomHandler(event.type, event, supabase);

    return new Response('OK', { status: 200 });

  } catch (error) {
    console.error('Webhook processing error:', error);
    return new Response('Internal server error', { status: 500 });
  }
});

/*
supabase functions deploy stripe-webhook --no-verify-jwt
*/