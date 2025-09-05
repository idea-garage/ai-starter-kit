/**
 * Stripeクライアント共通設定
 */

import Stripe from 'https://esm.sh/stripe@14.21.0';

// 環境判定
const ENVIRONMENT = Deno.env.get('ENVIRONMENT') || 'development';
const isLive = ENVIRONMENT === 'live';
const isTest = ENVIRONMENT === 'test';

// サイトURL設定（環境別）
const SITE_URL = Deno.env.get('SITE_URL') || (
  isLive ? 'https://your-domain.com' : 'http://localhost:8080'
);

// Stripe API設定（環境別）
const STRIPE_SECRET_KEY = isLive 
  ? Deno.env.get('STRIPE_SECRET_KEY_LIVE')
  : Deno.env.get('STRIPE_SECRET_KEY_TEST');

const STRIPE_WEBHOOK_SECRET = isLive
  ? Deno.env.get('STRIPE_WEBHOOK_SECRET_LIVE')
  : Deno.env.get('STRIPE_WEBHOOK_SECRET_TEST');

if (!STRIPE_SECRET_KEY) {
  throw new Error(`Stripe設定が不足しています: ${isLive ? 'STRIPE_SECRET_KEY_LIVE' : 'STRIPE_SECRET_KEY_TEST'}`);
}

// Stripeクライアント初期化
export const stripe = new Stripe(STRIPE_SECRET_KEY, {
  apiVersion: '2023-10-16',
});

// Webhook設定
export const STRIPE_CONFIG = {
  SECRET_KEY: STRIPE_SECRET_KEY,
  WEBHOOK_SECRET: STRIPE_WEBHOOK_SECRET,
  API_VERSION: '2023-10-16' as const,
  ENVIRONMENT: ENVIRONMENT,
  IS_LIVE: isLive,
  IS_TEST: isTest,
  SITE_URL: SITE_URL,
};

// プラン情報型定義
export interface PlanInfo {
  id: string;
  name: string;
  price: number;
  stripePriceId: string;
  trialDays: number;
}

// 商品情報型定義
export interface ProductInfo {
  id: string;
  name: string;
  price: number;
  currency: string;
  stripePriceId?: string;
}

// 共通型定義
export interface StripeCustomer {
  id: string;
  email: string;
  name?: string;
  metadata?: Record<string, string>;
}

export interface StripePaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: string;
  client_secret: string;
  metadata?: Record<string, string>;
}

export interface StripeSubscription {
  id: string;
  customer: string;
  status: string;
  current_period_start: number;
  current_period_end: number;
  items: {
    data: Array<{
      id: string;
      price: {
        id: string;
        unit_amount: number;
        currency: string;
        recurring: {
          interval: string;
        };
      };
    }>;
  };
}

// エラーハンドリング
export class StripeError extends Error {
  constructor(
    message: string,
    public code?: string,
    public statusCode?: number
  ) {
    super(message);
    this.name = 'StripeError';
  }
}

// プラン情報を取得
export async function getPlanInfo(
  supabase: any,
  planId: string, 
  billingCycle: 'monthly' | 'yearly'
): Promise<PlanInfo | null> {
  try {
    const { data, error } = await supabase
      .from('subscription_plans')
      .select('*')
      .eq('id', planId)
      .eq('is_active', true)
      .single();

    if (error || !data) {
      console.error('プラン取得エラー:', error);
      return null;
    }

    const price = billingCycle === 'monthly' ? data.monthly_price : data.yearly_price;
    
    // 環境別のStripe価格IDを取得
    const stripePriceId = billingCycle === 'monthly' 
      ? (isLive ? data.monthly_stripe_price_id_live : data.monthly_stripe_price_id_test)
      : (isLive ? data.yearly_stripe_price_id_live : data.yearly_stripe_price_id_test);

    if (!price || !stripePriceId) {
      console.error('プランの価格情報が不完全:', { planId, billingCycle });
      return null;
    }

    return {
      id: data.id,
      name: data.name,
      price: price,
      stripePriceId: stripePriceId,
      trialDays: data.trial_days || 0
    };
  } catch (error) {
    console.error('プラン取得エラー:', error);
    return null;
  }
}

// 商品情報を取得
export async function getProductInfo(
  supabase: any,
  productId: string
): Promise<ProductInfo | null> {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', productId)
      .eq('is_active', true)
      .single();

    if (error || !data) {
      console.error('商品取得エラー:', error);
      return null;
    }

    // 環境別のStripe価格IDを取得
    const stripePriceId = isLive ? data.stripe_price_id_live : data.stripe_price_id_test;

    return {
      id: data.id,
      name: data.name,
      price: data.price,
      currency: data.currency,
      stripePriceId: stripePriceId
    };
  } catch (error) {
    console.error('商品取得エラー:', error);
    return null;
  }
}

// 共通ユーティリティ関数
export function formatStripeAmount(amount: number, currency: string): number {
  // JPYのみ小数点なし、その他は100倍
  if (currency.toLowerCase() === 'jpy') {
    return Math.round(amount); // 円はそのまま
  } else {
    return Math.round(amount * 100); // USDなどはセントに変換
  }
}

export function parseStripeAmount(amount: number, currency: string): number {
  // JPYのみ小数点なし、その他は100分の1
  if (currency.toLowerCase() === 'jpy') {
    return amount; // 円はそのまま
  } else {
    return amount / 100; // USDなどはセントからドルに変換
  }
}

// Stripe顧客作成・取得の共通関数
export async function getOrCreateStripeCustomer(
  supabase: any,
  userId: string,
  email?: string
): Promise<string> {
  try {
    // user_settingsから既存のStripe顧客IDを取得
    const { data: userSettings } = await supabase
      .from('user_settings')
      .select('stripe_customer_id, email')
      .eq('id', userId)
      .single();

    // 既存の顧客IDがある場合、Stripeで確認
    if (userSettings?.stripe_customer_id) {
      try {
        const customer = await stripe.customers.retrieve(userSettings.stripe_customer_id);
        if (!customer.deleted) {
          return userSettings.stripe_customer_id;
        }
      } catch (error) {
        console.log('既存のStripe顧客が見つからない、新規作成します');
      }
    }

    // ユーザー情報を取得
    const { data: userProfile } = await supabase
      .from('user_profiles')
      .select('display_name, username')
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

    // user_settingsに保存
    await supabase
      .from('user_settings')
      .upsert({
        id: userId,
        stripe_customer_id: customer.id,
        email: customer.email || userSettings?.email
      }, {
        onConflict: 'id'
      });

    return customer.id;
  } catch (error) {
    console.error('Stripe顧客作成エラー:', error);
    throw error;
  }
}
