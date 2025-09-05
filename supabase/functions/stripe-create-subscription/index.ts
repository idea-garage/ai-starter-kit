/**
 * Stripeサブスクリプション作成エッジファンクション
 * フロントエンドからサブスクリプションを作成
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'supabase';
import Stripe from 'stripe';

// Supabase設定
const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Stripe設定
const stripeSecretKey = Deno.env.get('STRIPE_SECRET_KEY');
const stripe = new Stripe(stripeSecretKey || '', {
  apiVersion: '2023-10-16',
});

// サブスクリプションリクエスト型定義
interface SubscriptionRequest {
  userId: string;
  priceId: string;
  quantity?: number;
  trialPeriodDays?: number;
  couponCode?: string;
  successUrl?: string;
  cancelUrl?: string;
  metadata?: Record<string, string>;
}

// ユーザー認証チェック
async function verifyUser(userId: string): Promise<boolean> {
  try {
    const { data: user, error } = await supabase
      .from('user_profiles')
      .select('id')
      .eq('id', userId)
      .single();

    return !error && !!user;
  } catch (error) {
    console.error('ユーザー認証エラー:', error);
    return false;
  }
}

// Stripe顧客を作成または取得
async function getOrCreateStripeCustomer(userId: string): Promise<string> {
  try {
    // 既存のStripe顧客を検索
    const { data: existingCustomer } = await supabase
      .from('stripe_customers')
      .select('stripe_customer_id')
      .eq('user_id', userId)
      .single();

    if (existingCustomer) {
      return existingCustomer.stripe_customer_id;
    }

    // ユーザー情報を取得
    const { data: userProfile } = await supabase
      .from('user_profiles')
      .select('display_name, username')
      .eq('id', userId)
      .single();

    const { data: userSettings } = await supabase
      .from('user_settings')
      .select('email')
      .eq('id', userId)
      .single();

    // Stripe顧客を作成
    const customer = await stripe.customers.create({
      email: userSettings?.email,
      name: userProfile?.display_name || userProfile?.username,
      metadata: {
        user_id: userId
      }
    });

    // データベースに保存
    await supabase
      .from('stripe_customers')
      .insert({
        user_id: userId,
        stripe_customer_id: customer.id,
        email: customer.email,
        name: customer.name
      });

    return customer.id;
  } catch (error) {
    console.error('Stripe顧客作成エラー:', error);
    throw error;
  }
}

// クーポン情報を取得
async function getCouponInfo(couponCode: string): Promise<Stripe.Coupon | null> {
  try {
    const coupon = await stripe.coupons.retrieve(couponCode);
    return coupon;
  } catch (error) {
    console.error('クーポン取得エラー:', error);
    return null;
  }
}

// サブスクリプション履歴を記録
async function logSubscription(
  userId: string,
  subscription: Stripe.Subscription,
  request: SubscriptionRequest
): Promise<void> {
  try {
    await supabase
      .from('subscriptions')
      .insert({
        user_id: userId,
        stripe_subscription_id: subscription.id,
        stripe_customer_id: subscription.customer as string,
        price_id: request.priceId,
        status: subscription.status,
        current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
        current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
        cancel_at_period_end: subscription.cancel_at_period_end,
        metadata: {
          ...request.metadata,
          ...subscription.metadata
        }
      });
  } catch (error) {
    console.error('サブスクリプション履歴記録エラー:', error);
  }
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
    const request: SubscriptionRequest = await req.json();

    // 必須パラメータの検証
    if (!request.userId || !request.priceId) {
      return new Response(
        JSON.stringify({ error: 'userId, priceIdは必須です' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // ユーザー認証
    const isUserValid = await verifyUser(request.userId);
    if (!isUserValid) {
      return new Response(
        JSON.stringify({ error: '無効なユーザーです' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Stripe顧客を取得または作成
    const customerId = await getOrCreateStripeCustomer(request.userId);

    // クーポン情報を取得（指定されている場合）
    let coupon = null;
    if (request.couponCode) {
      coupon = await getCouponInfo(request.couponCode);
      if (!coupon) {
        return new Response(
          JSON.stringify({ error: '無効なクーポンコードです' }),
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }
    }

    // Stripe Checkoutセッションを作成
    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      payment_method_types: ['card'],
      mode: 'subscription',
      customer: customerId,
      line_items: [
        {
          price: request.priceId,
          quantity: request.quantity || 1,
        },
      ],
      success_url: request.successUrl || `${Deno.env.get('SITE_URL')}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: request.cancelUrl || `${Deno.env.get('SITE_URL')}/cancel`,
      metadata: {
        user_id: request.userId,
        price_id: request.priceId,
        ...request.metadata
      },
    };

    // トライアル期間を設定（指定されている場合）
    if (request.trialPeriodDays) {
      sessionParams.subscription_data = {
        trial_period_days: request.trialPeriodDays,
      };
    }

    // クーポンを適用（指定されている場合）
    if (coupon) {
      sessionParams.discounts = [{
        coupon: coupon.id,
      }];
    }

    const session = await stripe.checkout.sessions.create(sessionParams);

    return new Response(
      JSON.stringify({
        success: true,
        checkout_url: session.url,
        session_id: session.id,
        customer_id: customerId
      }),
      { 
        status: 200,
        headers: { 
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        }
      }
    );

  } catch (error) {
    console.error('サブスクリプション作成エラー:', error);
    
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error'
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
