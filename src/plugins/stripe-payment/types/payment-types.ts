// Stripe決済プラグイン型定義

// 決済方法
export type PaymentMethod = 'card' | 'bank_transfer' | 'paypal';

// 決済ステータス
export type PaymentStatus = 'pending' | 'processing' | 'succeeded' | 'failed' | 'canceled';

// 通貨
export type Currency = 'jpy' | 'usd' | 'eur';

// 決済アイテム
export interface PaymentItem {
  id: string;
  name: string;
  description?: string;
  amount: number;
  currency: Currency;
  quantity: number;
}

// 決済リクエスト
export interface PaymentRequest {
  items: PaymentItem[];
  customerId?: string;
  paymentMethod: PaymentMethod;
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
}

// 決済レスポンス
export interface PaymentResponse {
  id: string;
  status: PaymentStatus;
  amount: number;
  currency: Currency;
  clientSecret?: string;
  paymentIntentId?: string;
  sessionId?: string;
  error?: string;
}

// サブスクリプション
export interface Subscription {
  id: string;
  customerId: string;
  priceId: string;
  status: 'active' | 'canceled' | 'past_due' | 'unpaid';
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  items: {
    priceId: string;
    quantity: number;
  }[];
}

// サブスクリプション作成リクエスト
export interface CreateSubscriptionRequest {
  customerId: string;
  priceId: string;
  quantity?: number;
  trialPeriodDays?: number;
  metadata?: Record<string, string>;
}

// 請求履歴
export interface BillingHistory {
  id: string;
  customerId: string;
  amount: number;
  currency: Currency;
  status: PaymentStatus;
  description: string;
  createdAt: string;
  paidAt?: string;
  invoiceUrl?: string;
}

// Stripe設定
export interface StripeConfig {
  publicKey: string;
  secretKey: string;
  webhookSecret: string;
}

// 決済エラー
export interface PaymentError {
  code: string;
  message: string;
  type: 'card_error' | 'api_error' | 'authentication_error' | 'invalid_request_error';
}
