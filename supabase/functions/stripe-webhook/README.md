# Stripe Webhook Handler

Stripe Webhook処理機能

## エッジファンクション Secret
- `ENVIRONMENT` - 環境設定 (test/live)
- `STRIPE_SECRET_KEY_TEST` - Stripeテスト環境APIキー
- `STRIPE_SECRET_KEY_LIVE` - Stripe本番環境APIキー
- `STRIPE_WEBHOOK_SECRET_TEST` - Stripeテスト環境Webhookシークレット
- `STRIPE_WEBHOOK_SECRET_LIVE` - Stripe本番環境Webhookシークレット

## データベース
- `stripe_payments`
- `user_subscriptions`

## デプロイ
```bash
# Secret設定
supabase secrets set STRIPE_SECRET_KEY_TEST=sk_test_xxx
supabase secrets set STRIPE_SECRET_KEY_LIVE=sk_live_xxx
supabase secrets set STRIPE_WEBHOOK_SECRET_TEST=whsec_test_xxx
supabase secrets set STRIPE_WEBHOOK_SECRET_LIVE=whsec_live_xxx
supabase secrets set ENVIRONMENT=test

# デプロイ
supabase functions deploy stripe-webhook
```

## Stripe Webhook設定

1. StripeダッシュボードでWebhookエンドポイントを設定
2. エンドポイントURL: `https://your-project.supabase.co/functions/v1/stripe-webhook`
3. イベント選択:
   - **決済**: `payment_intent.succeeded`, `payment_intent.payment_failed`
   - **サブスクリプション**: `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`
   - **チェックアウト**: `checkout.session.completed`, `checkout.session.expired`

