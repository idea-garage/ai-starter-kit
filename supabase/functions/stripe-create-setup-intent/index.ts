/**
 * Stripeセットアップインテント作成エッジファンクション
 * カード情報更新用のSetupIntentを取得
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { stripe, getOrCreateStripeCustomer } from '../_shared/stripe.ts';
import { supabaseService, getUserIdFromHeader } from '../_shared/supabase.ts';
import { corsHeaders } from '../_shared/cors.ts';

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // ヘッダーからユーザーIDを取得
    const userId = await getUserIdFromHeader(req);

    // Stripe顧客IDを取得または作成
    const customerId = await getOrCreateStripeCustomer(supabaseService, userId);

    // StripeでSetupIntentを作成（カード情報更新用）
    const setupIntent = await stripe.setupIntents.create({
      customer: customerId,
      metadata: {
        user_id: userId,
        purpose: 'card_update',
      },
      payment_method_types: ['card'],
      usage: 'off_session',
    });

    // 値の返却
    return new Response(
      JSON.stringify({
        setupIntentSecret: setupIntent.client_secret,
        stripeCustomerId: customerId,
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200, 
      }
    );
  } catch (error: any) {
    console.error('Error creating setup intent:', error);
    return new Response(
      JSON.stringify({
        title: 'エラーが発生しました',
        message: error.message,
        code: error.code,
        detail: error.detail,
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400, 
      }
    );
  }
});

/*
supabase functions deploy stripe-create-setup-intent
*/
