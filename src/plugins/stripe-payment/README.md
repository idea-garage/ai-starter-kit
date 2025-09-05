# Stripe決済プラグイン

Stripe決済・サブスクリプション機能を提供するプラグイン

## 機能

- 決済セッション作成
- サブスクリプションセッション作成
- 商品・プラン管理
- 決済・サブスクリプション履歴

## 使用方法

```typescript
import { PaymentService, SubscriptionService, PaymentForm } from '@/plugins/stripe-payment';

// サービス初期化
const paymentService = new PaymentService('https://your-project.supabase.co');
const subscriptionService = new SubscriptionService('https://your-project.supabase.co');

// 決済作成
const response = await paymentService.createPayment({
  userId: 'user-id',
  productId: 'product-id',
  amount: 1000,
  currency: 'jpy'
});

// サブスクリプション作成
const subResponse = await subscriptionService.createSubscription({
  userId: 'user-id',
  planId: 'plan-id',
  billingCycle: 'monthly'
});
```

## 依存関係

- Stripeエッジファンクション
- Supabase認証
