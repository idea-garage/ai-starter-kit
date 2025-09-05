# Stripe Setup Intent Creator

Stripeセットアップインテント作成機能

## エッジファンクション Secret
- `ENVIRONMENT` - 環境設定 (test/live)
- `STRIPE_SECRET_KEY_TEST` - Stripeテスト環境APIキー
- `STRIPE_SECRET_KEY_LIVE` - Stripe本番環境APIキー

## データベース
- `stripe_setup_intents`
- `user_settings`

## デプロイ
```bash
# Secret設定
supabase secrets set ENVIRONMENT=test
supabase secrets set STRIPE_SECRET_KEY_TEST=sk_test_xxx
supabase secrets set STRIPE_SECRET_KEY_LIVE=sk_live_xxx

# デプロイ
supabase functions deploy stripe-create-setup-intent
```