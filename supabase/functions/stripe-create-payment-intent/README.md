# Stripe Payment Intent Creator

Stripe決済インテント作成機能

## エッジファンクション Secret
- `ENVIRONMENT` - 環境設定 (test/live)
- `STRIPE_SECRET_KEY_TEST` - Stripeテスト環境APIキー
- `STRIPE_SECRET_KEY_LIVE` - Stripe本番環境APIキー

## データベース
- `products`
- `stripe_payments`
- `user_settings`

## デプロイ
```bash
supabase functions deploy stripe-create-payment-intent
```