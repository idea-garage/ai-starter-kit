/**
 * Stripeサブスクリプション作成エッジファンクション
 * フロントエンドからサブスクリプションを作成
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import Stripe from 'stripe';
import { stripe, getOrCreateStripeCustomer, STRIPE_CONFIG, getPlanInfo, PlanInfo } from '../_shared/stripe.ts';
import { supabaseService, getUserIdFromHeader } from '../_shared/supabase.ts';
import { corsHeaders, createErrorResponse, createSuccessResponse } from '../_shared/cors.ts';
import {
  generateSuccessUrl,
  generateCancelUrl,
  beforeSubscriptionCreate,
  afterSubscriptionCreate,
  handleSubscriptionError,
  customizeSessionParams,
  validatePriceId,
  checkUserLimits
} from './custom-code.ts';

// サブスクリプションリクエスト型定義
interface SubscriptionRequest {
  userId: string;
  planId: string; // プランレコードID
  billingCycle: 'monthly' | 'yearly'; // 請求サイクル
  quantity?: number;
  trialPeriodDays?: number;
  couponCode?: string;
  successUrl?: string;
  cancelUrl?: string;
  metadata?: Record<string, string>;
  // 後方互換性のため（非推奨）
  priceId?: string;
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
async function _logSubscription(
  userId: string,
  subscription: Stripe.Subscription,
  stripePriceId: string
): Promise<void> {
  try {
    await supabaseService
      .from('user_subscriptions')
      .insert({
        user_id: userId,
        stripe_subscription_id: subscription.id,
        plan_key: stripePriceId,
        status: subscription.status,
        started_at: new Date(subscription.current_period_start * 1000).toISOString(),
        ended_at: subscription.cancel_at_period_end 
          ? new Date(subscription.current_period_end * 1000).toISOString() 
          : null,
        environment: 'production',
        payment_reason: 'subscription_created'
      });
  } catch (error) {
    console.error('サブスクリプション履歴記録エラー:', error);
  }
}

// メイン処理
serve(async (req) => {
  // CORS対応
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  
  if (req.method !== 'POST') {
    return createErrorResponse('Method not allowed', 405);
  }

  try {
    const request: SubscriptionRequest = await req.json();

    // ユーザー認証
    const userId = await getUserIdFromHeader(req);
    if (!userId) {
      throw new Error('無効なユーザーです');
    }

    // 必須パラメータの検証
    if (!request.userId || (!request.planId && !request.priceId)) {
      throw new Error('userId, planId（またはpriceId）は必須です');
    }

    // プラン情報の取得
    let planInfo = null;
    let stripePriceId = '';
    
    if (request.planId) {
      // 新API: プランID指定
      if (!request.billingCycle) {
        throw new Error('billingCycleは必須です（monthly または yearly）');
      }
      
      planInfo = await getPlanInfo(supabaseService, request.planId, request.billingCycle);
      if (!planInfo) {
        throw new Error('プランが見つからないか、無効です');
      }
      
      stripePriceId = planInfo.stripePriceId;
    } else if (request.priceId) {
      // 旧API: 価格ID直接指定（後方互換性）
      const priceValidation = validatePriceId(request.priceId);
      if (!priceValidation.isValid) {
        throw new Error(priceValidation.error);
      }
      stripePriceId = request.priceId;
    }

    // ユーザー制限のチェック
    const userLimits = checkUserLimits(request.userId, stripePriceId);
    if (!userLimits.canSubscribe) {
      throw new Error(userLimits.error || 'サブスクリプションの作成ができません');
    }

    // サブスクリプション作成前の処理
    const beforeResult = beforeSubscriptionCreate(
      request.userId, 
      stripePriceId, 
      request.metadata
    );
    if (!beforeResult.shouldProceed) {
      throw new Error(beforeResult.error || 'サブスクリプション作成前の処理に失敗しました');
    }

    // Stripe顧客を取得または作成
    const customerId = await getOrCreateStripeCustomer(supabaseService, request.userId);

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
    const siteUrl = STRIPE_CONFIG.SITE_URL;
    const baseSessionParams: Stripe.Checkout.SessionCreateParams = {
      payment_method_types: ['card'],
      mode: 'subscription',
      customer: customerId,
      line_items: [
        {
          price: stripePriceId,
          quantity: request.quantity || 1,
        },
      ],
      success_url: generateSuccessUrl(siteUrl, request.successUrl),
      cancel_url: generateCancelUrl(siteUrl, request.cancelUrl),
      metadata: {
        user_id: request.userId,
        price_id: stripePriceId,
        plan_id: request.planId || null,
        billing_cycle: request.billingCycle || null,
        ...beforeResult.additionalMetadata,
        ...request.metadata
      },
    };

    // トライアル期間を設定（指定されている場合、またはプランに設定されている場合）
    const trialDays = request.trialPeriodDays || (planInfo?.trialDays || 0);
    if (trialDays > 0) {
      baseSessionParams.subscription_data = {
        trial_period_days: trialDays,
      };
    }

    // クーポンを適用（指定されている場合）
    if (coupon) {
      baseSessionParams.discounts = [{
        coupon: coupon.id,
      }];
    }

    // セッションパラメータをカスタマイズ
    const sessionParams = customizeSessionParams(baseSessionParams, {
      successUrl: request.successUrl,
      cancelUrl: request.cancelUrl,
      additionalMetadata: beforeResult.additionalMetadata
    });

    // セッションを作成
    const session = await stripe.checkout.sessions.create(sessionParams);

    // サブスクリプション作成後の処理
    const afterResult = afterSubscriptionCreate(
      request.userId,
      session.id,
      session.id,
      {
        ...beforeResult.additionalMetadata,
        ...request.metadata
      }
    );

    if (!afterResult.success) {
      console.warn('サブスクリプション作成後処理でエラー:', afterResult.error);
    }

    return createSuccessResponse({
        success: true,
        checkout_url: session.url,
        session_id: session.id,
        message: 'サブスクリプションセッションが作成されました'
    });

  } catch (error) {
    console.error('サブスクリプション作成エラー:', error);
    
    // エラーハンドリング
    const request = await req.json().catch(() => ({}));
    const errorResult = handleSubscriptionError(
      request?.userId || 'unknown',
      error instanceof Error ? error : new Error('Unknown error'),
      { priceId: request?.priceId || 'unknown' }
    );
    
    return createErrorResponse(
      errorResult.errorMessage,
      errorResult.shouldRetry ? 500 : 400
    );
  }
});
