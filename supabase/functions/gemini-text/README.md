# Gemini Text Edge Function

Gemini APIを使用したテキスト生成、翻訳、要約機能を提供するSupabase Edge Functionです。

## 機能

- **テキスト生成**: プロンプトに基づく高品質なテキスト生成
- **翻訳**: 多言語間の翻訳機能
- **要約**: 様々なスタイルでのテキスト要約

## 使用方法

### テキスト生成
```bash
curl -X POST 'https://your-project.supabase.co/functions/v1/gemini-text' \
  -H 'Authorization: Bearer YOUR_ANON_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "mode": "text-generation",
    "prompt": "こんにちは、世界！",
    "language": "ja",
    "maxTokens": 2048,
    "temperature": 0.7
  }'
```

### 翻訳
```bash
curl -X POST 'https://your-project.supabase.co/functions/v1/gemini-text' \
  -H 'Authorization: Bearer YOUR_ANON_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "mode": "translation",
    "text": "Hello, World!",
    "sourceLanguage": "en",
    "targetLanguage": "ja"
  }'
```

### 要約
```bash
curl -X POST 'https://your-project.supabase.co/functions/v1/gemini-text' \
  -H 'Authorization: Bearer YOUR_ANON_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "mode": "summarization",
    "text": "長いテキスト...",
    "style": "basic",
    "language": "ja",
    "maxLength": 500
  }'
```

## 環境変数

- `GEMINI_API_KEY`: Gemini APIキー（必須）

## レスポンス形式

```typescript
{
  success: boolean;
  text: string;
  mode: string;
  language?: string;
  targetLanguage?: string;
  error?: string;
}
```

## デプロイ

```bash
supabase functions deploy gemini-text
```
