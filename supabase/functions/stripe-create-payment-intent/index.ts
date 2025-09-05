/**
 * Stripe決済インテント作成エッジファンクション
 * フロントエンドから決済インテントを作成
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

// 決済リクエスト型定義
interface PaymentRequest {
  userId: string;
  amount: number;
  currency: string;
  description?: string;
  metadata?: Record<string, string>;
  paymentMethodTypes?: string[];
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


// テーブルは stripe_payments など
// subscriptions


// Stripe顧客を作成または取得

// user_settings.stripe_customer_id を利用すること
// DBにあっても実際にStripe顧客が消えていれば作成
async function getOrCreateStripeCustomer(userId: string, email?: string): Promise<string> {
  try {
    // 既存のStripe顧客を検索
    // const { data: existingCustomer } = await supabase
    //   .from('stripe_customers')
    //   .select('stripe_customer_id')
    //   .eq('user_id', userId)
    //   .single();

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
      email: email || userSettings?.email,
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

// 決済履歴を記録
async function logPaymentIntent(
  userId: string,
  paymentIntent: Stripe.PaymentIntent,
  request: PaymentRequest
): Promise<void> {
  try {
    await supabase
      .from('payment_history')
      .insert({
        user_id: userId,
        stripe_payment_intent_id: paymentIntent.id,
        amount: paymentIntent.amount,
        currency: paymentIntent.currency,
        status: paymentIntent.status,
        description: request.description || paymentIntent.description,
        metadata: {
          ...request.metadata,
          ...paymentIntent.metadata
        }
      });
  } catch (error) {
    console.error('決済履歴記録エラー:', error);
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
    const request: PaymentRequest = await req.json();

    // 必須パラメータの検証
    if (!request.userId || !request.amount || !request.currency) {
      return new Response(
        JSON.stringify({ error: 'userId, amount, currencyは必須です' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 金額の検証
    if (request.amount <= 0) {
      return new Response(
        JSON.stringify({ error: 'amountは0より大きい値である必要があります' }),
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

    // 決済インテントを作成
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(request.amount), // Stripeは整数（セント単位）を要求
      currency: request.currency.toLowerCase(),
      customer: customerId,
      description: request.description,
      metadata: {
        user_id: request.userId,
        ...request.metadata
      },
      automatic_payment_methods: {
        enabled: true,
      },
      payment_method_types: request.paymentMethodTypes || ['card'],
    });

    // 決済履歴を記録
    await logPaymentIntent(request.userId, paymentIntent, request);

    return new Response(
      JSON.stringify({
        success: true,
        client_secret: paymentIntent.client_secret,
        payment_intent_id: paymentIntent.id,
        amount: paymentIntent.amount,
        currency: paymentIntent.currency,
        status: paymentIntent.status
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
    console.error('決済インテント作成エラー:', error);
    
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
