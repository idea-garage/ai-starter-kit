# 開発・テストページ

AI機能プラグインのテストとデバッグを行うページです。

## アクセス方法

- **メインページ**: `/dev`
- **AI機能テスト**: `/dev/ai-test`
- **プラグインテスト**: `/dev/plugin-test`

## 環境変数設定

### フロントエンド側（.env.local）
```bash
# Supabase設定
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Supabaseエッジファンクション側
```bash
# Gemini APIキーを設定
supabase secrets set GEMINI_API_KEY=your_gemini_api_key_here
```

## テスト機能

### AI機能テスト (`/dev/ai-test`)
- **テキスト生成**: プロンプト入力・生成テスト
- **翻訳**: 多言語翻訳テスト
- **要約**: 様々なスタイルでの要約テスト
- **音声合成**: TTS機能テスト
- **音声認識**: STT機能テスト
- **エンベディング**: ベクトル生成・類似度検索テスト

### プラグインテスト (`/dev/plugin-test`)
- **エッジファンクション通信テスト**
- **環境変数チェック**
- **API応答確認**

## 実装済みプラグイン

### 🤖 Gemini Text
- テキスト生成
- 翻訳（12言語対応）
- 要約（4スタイル）

### 🎤 Gemini Speech
- Text-to-Speech (TTS)
- Speech-to-Text (STT)
- 音声選択

### 🔍 Gemini Embeddings
- エンベディング生成
- 類似度検索
- バッチ処理

## エッジファンクション

- `/functions/v1/gemini-text`
- `/functions/v1/gemini-speech`
- `/functions/v1/gemini-embeddings`

## デプロイ

```bash
# エッジファンクションのデプロイ
supabase functions deploy gemini-text
supabase functions deploy gemini-speech
supabase functions deploy gemini-embeddings
```
