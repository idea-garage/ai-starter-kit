/**
 * Stripe決済プラグインの型定義
 */

// 決済リクエスト
export interface PaymentRequest {
  userId: string;
  productId?: string;
  amount?: number;
  currency?: string;
  successUrl?: string;
  cancelUrl?: string;
  metadata?: Record<string, string>;
}

// サブスクリプションリクエスト
export interface SubscriptionRequest {
  userId: string;
  planId: string;
  billingCycle: 'monthly' | 'yearly';
  quantity?: number;
  trialPeriodDays?: number;
  couponCode?: string;
  successUrl?: string;
  cancelUrl?: string;
  metadata?: Record<string, string>;
}

// 決済レスポンス
export interface PaymentResponse {
  success: boolean;
  checkoutUrl?: string;
  sessionId?: string;
  message?: string;
  error?: string;
}

// サブスクリプションレスポンス
export interface SubscriptionResponse {
  success: boolean;
  checkoutUrl?: string;
  sessionId?: string;
  message?: string;
  error?: string;
}

// 商品情報
export interface ProductInfo {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  stripePriceId: string;
}

// プラン情報
export interface PlanInfo {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  currency: string;
  monthlyStripePriceId: string;
  yearlyStripePriceId: string;
  trialDays?: number;
}

// 決済履歴
export interface PaymentHistory {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
  stripePaymentIntentId?: string;
}

// サブスクリプション履歴
export interface SubscriptionHistory {
  id: string;
  userId: string;
  planKey: string;
  status: string;
  startedAt: string;
  endedAt?: string;
  createdAt: string;
  stripeSubscriptionId?: string;
}
