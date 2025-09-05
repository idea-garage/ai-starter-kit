/**
 * Stripe Create Subscription カスタムコード
 * サブスクリプション作成時のカスタム処理
 */

import type { Stripe } from 'https://esm.sh/stripe@14.21.0';

// デフォルトのURL設定
export const DEFAULT_URLS = {
  success: '/subscription/success',
  cancel: '/subscription/cancel',
  billing: '/subscription/billing',
  portal: '/subscription/portal'
} as const;

// 成功URLを生成
export function generateSuccessUrl(
  baseUrl: string, 
  customUrl?: string,
  additionalParams?: Record<string, string>
): string {
  const url = customUrl || DEFAULT_URLS.success;
  const fullUrl = url.startsWith('http') ? url : `${baseUrl}${url}`;
  
  // セッションIDパラメータを追加
  const params = new URLSearchParams({
    session_id: '{CHECKOUT_SESSION_ID}',
    ...additionalParams
  });
  
  return `${fullUrl}?${params.toString()}`;
}

// キャンセルURLを生成
export function generateCancelUrl(
  baseUrl: string, 
  customUrl?: string,
  additionalParams?: Record<string, string>
): string {
  const url = customUrl || DEFAULT_URLS.cancel;
  const fullUrl = url.startsWith('http') ? url : `${baseUrl}${url}`;
  
  if (additionalParams && Object.keys(additionalParams).length > 0) {
    const params = new URLSearchParams(additionalParams);
    return `${fullUrl}?${params.toString()}`;
  }
  
  return fullUrl;
}

// 請求ポータルURLを生成
export function generateBillingPortalUrl(
  baseUrl: string,
  returnUrl?: string
): string {
  const url = returnUrl || DEFAULT_URLS.billing;
  return url.startsWith('http') ? url : `${baseUrl}${url}`;
}

// サブスクリプション作成前の処理
export function beforeSubscriptionCreate(
  _userId: string,
  _priceId: string,
  metadata?: Record<string, string>
): {
  shouldProceed: boolean;
  error?: string;
  additionalMetadata?: Record<string, string>;
} {
  try {
    // ユーザーの既存サブスクリプションをチェック
    // ここで重複チェックや制限チェックを実装
    
    // 追加のメタデータを生成
    const additionalMetadata = {
      created_at: new Date().toISOString(),
      user_agent: 'stripe-subscription-api',
      ...metadata
    };
    
    return {
      shouldProceed: true,
      additionalMetadata
    };
  } catch (error) {
    console.error('サブスクリプション作成前処理エラー:', error);
    return {
      shouldProceed: false,
      error: 'サブスクリプション作成前の処理に失敗しました'
    };
  }
}

// サブスクリプション作成後の処理
export function afterSubscriptionCreate(
  _userId: string,
  _subscriptionId: string,
  _sessionId: string,
  _metadata?: Record<string, string>
): {
  success: boolean;
  error?: string;
} {
  try {
    // サブスクリプション作成後の処理
    // 例: データベースへの記録、メール送信、ログ記録など
    
    console.log(`サブスクリプション作成完了: ${_subscriptionId} for user: ${_userId}`);
    
    return {
      success: true
    };
  } catch (error) {
    console.error('サブスクリプション作成後処理エラー:', error);
    return {
      success: false,
      error: 'サブスクリプション作成後の処理に失敗しました'
    };
  }
}

// エラーハンドリング
export function handleSubscriptionError(
  _userId: string,
  error: Error,
  context?: Record<string, unknown>
): {
  shouldRetry: boolean;
  errorMessage: string;
} {
  console.error('サブスクリプション作成エラー:', {
    userId: _userId,
    error: error.message,
    context
  });
  
  // エラータイプに応じた処理
  if (error.message.includes('card_declined')) {
    return {
      shouldRetry: false,
      errorMessage: 'カードが拒否されました。別のカードをお試しください。'
    };
  }
  
  if (error.message.includes('insufficient_funds')) {
    return {
      shouldRetry: false,
      errorMessage: '残高不足です。別のカードをお試しください。'
    };
  }
  
  if (error.message.includes('expired_card')) {
    return {
      shouldRetry: false,
      errorMessage: 'カードの有効期限が切れています。'
    };
  }
  
  // その他のエラーは再試行可能
  return {
    shouldRetry: true,
    errorMessage: 'サブスクリプションの作成に失敗しました。しばらくしてから再度お試しください。'
  };
}

// セッションパラメータのカスタマイズ
export function customizeSessionParams(
  baseParams: Stripe.Checkout.SessionCreateParams,
  customizations?: {
    successUrl?: string;
    cancelUrl?: string;
    billingPortalUrl?: string;
    additionalMetadata?: Record<string, string>;
  }
): Stripe.Checkout.SessionCreateParams {
  const siteUrl = Deno.env.get('SITE_URL') || 'http://localhost:3000';
  
  // 成功URLの設定
  if (customizations?.successUrl) {
    baseParams.success_url = generateSuccessUrl(siteUrl, customizations.successUrl);
  }
  
  // キャンセルURLの設定
  if (customizations?.cancelUrl) {
    baseParams.cancel_url = generateCancelUrl(siteUrl, customizations.cancelUrl);
  }
  
  // メタデータの追加
  if (customizations?.additionalMetadata) {
    baseParams.metadata = {
      ...baseParams.metadata,
      ...customizations.additionalMetadata
    };
  }
  
  return baseParams;
}

// 価格情報の検証
export function validatePriceId(priceId: string): {
  isValid: boolean;
  error?: string;
} {
  if (!priceId || typeof priceId !== 'string') {
    return {
      isValid: false,
      error: '価格IDが指定されていません'
    };
  }
  
  if (!priceId.startsWith('price_')) {
    return {
      isValid: false,
      error: '無効な価格ID形式です'
    };
  }
  
  return {
    isValid: true
  };
}

// ユーザー制限のチェック
export function checkUserLimits(
  _userId: string,
  _priceId: string
): {
  canSubscribe: boolean;
  error?: string;
  existingSubscription?: string;
} {
  try {
    // ここでユーザーの既存サブスクリプションをチェック
    // 例: 同じ価格のサブスクリプションが既に存在するかチェック
    
    return {
      canSubscribe: true
    };
  } catch (error) {
    console.error('ユーザー制限チェックエラー:', error);
    return {
      canSubscribe: false,
      error: 'ユーザー制限のチェックに失敗しました'
    };
  }
}
