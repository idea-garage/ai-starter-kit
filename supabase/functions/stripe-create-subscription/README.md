# Stripe Subscription Creator

Stripeサブスクリプション作成機能

## エッジファンクション Secret
- `ENVIRONMENT` - 環境設定 (test/live)
- `STRIPE_SECRET_KEY_TEST` - Stripeテスト環境APIキー
- `STRIPE_SECRET_KEY_LIVE` - Stripe本番環境APIキー

## データベース
- `subscription_plans`
- `user_subscriptions`
- `user_settings`

## デプロイ
```bash
# Secret設定
supabase secrets set STRIPE_SECRET_KEY_TEST=sk_test_xxx
supabase secrets set STRIPE_SECRET_KEY_LIVE=sk_live_xxx
supabase secrets set ENVIRONMENT=test

# デプロイ
supabase functions deploy stripe-create-subscription
```