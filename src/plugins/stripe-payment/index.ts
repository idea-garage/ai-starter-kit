// Stripe決済プラグインのエクスポート

export { StripeService } from './services/stripe.service';
export { PaymentService } from './services/payment.service';
export { PaymentButton } from './components/PaymentButton';
export { SubscriptionCard } from './components/SubscriptionCard';

// 型定義のエクスポート
export type {
  PaymentMethod,
  PaymentStatus,
  Currency,
  PaymentItem,
  PaymentRequest,
  PaymentResponse,
  Subscription,
  CreateSubscriptionRequest,
  BillingHistory,
  StripeConfig,
  PaymentError
} from './types/payment-types';

// プラグイン設定
export const pluginConfig = {
  name: 'stripe-payment',
  version: '1.0.0',
  description: 'Stripe決済プラグイン',
  dependencies: ['base'],
  services: {
    stripe: './services/stripe.service.ts',
    payment: './services/payment.service.ts'
  },
  components: {
    ui: ['PaymentButton', 'SubscriptionCard'],
    common: ['PaymentStatus', 'BillingHistory']
  }
};
