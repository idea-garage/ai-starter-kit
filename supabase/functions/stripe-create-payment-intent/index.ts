/**
 * Stripe決済インテント作成エッジファンクション
 * フロントエンドから決済インテントを作成
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { stripe, getOrCreateStripeCustomer, getProductInfo, ProductInfo } from '../_shared/stripe.ts';
import { supabaseService, getUserIdFromHeader } from '../_shared/supabase.ts';
import Stripe from 'stripe';
import { corsHeaders, createErrorResponse, createSuccessResponse } from '../_shared/cors.ts';

// 決済リクエスト型定義
interface PaymentRequest {
  userId: string;
  productId?: string; // 商品レコードID
  amount?: number; // セント単位（商品ID指定時は不要）
  currency?: string;
  description?: string;
  metadata?: Record<string, string>;
  paymentMethodTypes?: string[];
  // 後方互換性のため（非推奨）
  directAmount?: number;
}


// ユーザー認証チェック
async function verifyUser(req: Request): Promise<boolean> {
  try {

    const userId = await getUserIdFromHeader(req);
    if (!userId) {
      return false;
    }
    return true;

  } catch (error) {
    console.error('ユーザー認証エラー:', error);
    return false;
  }
}

// 決済履歴を記録
async function logPaymentIntent(
  userId: string,
  paymentIntent: Stripe.PaymentIntent,
  request: PaymentRequest
): Promise<void> {
  try {
    await supabaseService
      .from('stripe_payments')
      .insert({
        user_id: userId,
        stripe_payment_intent_id: paymentIntent.id,
        stripe_customer_id: paymentIntent.customer as string,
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
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return createErrorResponse('Method not allowed', 405);
  }

  try {
    const request: PaymentRequest = await req.json();

    // 必須パラメータの検証
    if (!request.userId || !request.amount || !request.currency) {
      throw new Error('必須パラメータが不足しています');
    }

    // 金額の検証
    if (request.amount <= 0) {
      throw new Error('amountは0より大きい値である必要があります');
    }

    // ユーザー認証
    const isUserValid = await verifyUser(req);
    if (!isUserValid) {
      throw new Error('無効なユーザーです');
    }

    // Stripe顧客を取得または作成
    const customerId = await getOrCreateStripeCustomer(supabaseService, request.userId);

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

    return createSuccessResponse({
      success: true,
      client_secret: paymentIntent.client_secret,
      payment_intent_id: paymentIntent.id,
      amount: paymentIntent.amount,
      currency: paymentIntent.currency,
      status: paymentIntent.status
    });


  } catch (error) {
    console.error('決済インテント作成エラー:', error);

    return createErrorResponse(error instanceof Error ? error.message : 'Internal server error', 500);
  }
});

/*
supabase functions deploy stripe-create-payment-intent
*/