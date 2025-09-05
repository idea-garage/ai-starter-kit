# Gemini Image Generator

Gemini画像生成機能

## エッジファンクション Secret
- `ENVIRONMENT` - 環境設定 (test/live)
- `GEMINI_API_KEY` - Gemini APIキー

## データベース
- `generated_images`
- `user_settings`

## デプロイ
```bash
# Secret設定
supabase secrets set ENVIRONMENT=test
supabase secrets set GEMINI_API_KEY=your_gemini_api_key

# デプロイ
supabase functions deploy gemini-image-generator
```
