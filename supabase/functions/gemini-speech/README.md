# Gemini Speech Edge Function

Gemini APIを使用した音声合成（TTS）・音声認識（STT）機能を提供するSupabase Edge Functionです。

## 機能

- **Text-to-Speech (TTS)**: テキストを自然な音声に変換
- **Speech-to-Text (STT)**: 音声をテキストに変換
- **音声品質チェック**: 音声データの品質評価

## 使用方法

### Text-to-Speech
```bash
curl -X POST 'https://your-project.supabase.co/functions/v1/gemini-speech' \
  -H 'Authorization: Bearer YOUR_ANON_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "mode": "tts",
    "text": "こんにちは、世界！",
    "voice": "default",
    "language": "ja",
    "speed": 1.0,
    "pitch": 1.0,
    "volume": 1.0
  }'
```

### Speech-to-Text
```bash
curl -X POST 'https://your-project.supabase.co/functions/v1/gemini-speech' \
  -H 'Authorization: Bearer YOUR_ANON_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "mode": "stt",
    "audioData": "base64-encoded-audio-data",
    "language": "ja",
    "format": "wav",
    "sampleRate": 44100
  }'
```

### 音声品質チェック
```bash
curl -X POST 'https://your-project.supabase.co/functions/v1/gemini-speech' \
  -H 'Authorization: Bearer YOUR_ANON_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "mode": "quality-check",
    "audioData": "base64-encoded-audio-data"
  }'
```

## 環境変数

- `GEMINI_API_KEY`: Gemini APIキー（必須）

## レスポンス形式

### TTS レスポンス
```typescript
{
  success: boolean;
  audioData?: string; // Base64 encoded audio
  mode: 'tts';
  language?: string;
  voice?: string;
  duration?: number;
  error?: string;
}
```

### STT レスポンス
```typescript
{
  success: boolean;
  text?: string;
  mode: 'stt';
  language?: string;
  error?: string;
}
```

## デプロイ

```bash
supabase functions deploy gemini-speech
```
