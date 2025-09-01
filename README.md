# Sugoude サンプルプロジェクト

スゴウデのプラグインを動かすためのサンプルプロジェクトです。

## 同梱内容

- bananano プラグイン、UI
  Gemini 2.5 Flash Image(nano-banana)による画像生成プラグイン

## セットアップ

### 1. Google AI Studio
1. [Google AI Studio](https://aistudio.google.com/apikey)にアクセス
2. 「+APIキーを作成」でAPIキーを取得
3. 「お支払い情報を設定」で請求先アカウントと紐づけ
   - 予算アラートの設定を推奨

### 2. Supabase

1. Supabaseクライアント設定
任意のSupabaseプロジェクトURLとキーを設定

src/integrations/supabase/client.ts
```
const SUPABASE_URL = "https://your-project-ref.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "your-supabase-anon-key"
```

2. Edge Functions用のSecret設定（CLIまたはダッシュボード）
Edge Functions > Secrets に以下を追加してSave
Key: GEMINI_API_KEY
Value: 取得したAPIキー

3. デプロイ
```bash
supabase functions deploy
```

### 3. 依存関係インストール
ターミナル等にて
```bash
npm install
```

### 4. 開発サーバー起動
```bash
npm run dev
```

## デプロイ

Cloudflare等でデプロイする際は、以下の環境変数設定を推奨：
※Lovableでの接続プレビューはできない

```bash
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key
```

## 設定ファイル

`src/integrations/supabase/client.ts`のSupabaseクライアント設定変更：

```typescript
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
```

