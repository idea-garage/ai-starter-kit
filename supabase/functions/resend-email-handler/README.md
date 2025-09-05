# Resend Email Handler

Resendメール送信機能

## エッジファンクション Secret
- `ENVIRONMENT` - 環境設定 (test/live)
- `RESEND_API_KEY` - Resend APIキー

## データベース
- `notifications`
- `user_settings`

## デプロイ
```bash
supabase functions deploy resend-email-handler
```