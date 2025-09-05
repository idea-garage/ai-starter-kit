# セットアップガイド

Banananoテンプレートアプリのセットアップ手順

## 動作環境

- Node.js 18以上
- npm または yarn
- Googleアカウント（Gemini API用）
- Supabaseアカウント

---

## クイックスタート（デモモード）

**APIキーやデータベース設定なしで、すぐにアプリを体験できます**

```bash
# 1. 依存関係をインストール
npm install

# 2. 開発サーバーを起動
npm run dev

# 3. ブラウザで http://localhost:8080 にアクセスし、画面を確認
```

デモモードでは以下が体験できます：
- サンプル画像でのギャラリー機能
- 画像生成・編集のUI操作
- いいね・公開設定などの機能フロー
- 全体的なアプリの動作確認

---

## 実装モードへの切り替え

デモモードから実装モードに切り替える方法：

### 設定ファイルの変更
`src/config/app.ts`で以下の設定を変更：

```typescript
export const APP_CONFIG = {
  DEMO_MODE: {
    ENABLED: false, // true から false に変更しデモモード無効化
    // ... 他の設定
  },
}
```

---

## 実装モードの詳細セットアップ

### 1. Gemini APIキーの取得

### 1-1. Google AI Studioでの設定
1. [Google AI Studio](https://aistudio.google.com/apikey)にアクセス
2. Googleアカウントでログイン
3. 「+APIキーを作成」をクリック
4. APIキーをコピーして保存（後のステップで使用）

### 1-2. 請求先アカウントの設定
1. 「お支払い情報を設定」をクリック
2. Google Cloud Consoleで請求先アカウントを設定
3. **重要**: 予算アラートの設定を推奨

## 2. Supabaseの設定

### 2-1. プロジェクト作成
1. [Supabase](https://supabase.com)にアクセス
2. アカウント作成・ログイン
3. 「New Project」をクリック
4. プロジェクト名を入力（例: `bananano-app`）
5. データベースパスワードを設定
6. リージョンを選択（推奨: Asia Pacific (Singapore)）
7. 「Create new project」をクリック

### 2-2. クライアント設定
1. Supabaseダッシュボード上部の「Connect」をクリック
2. 「React」と「Vite」を選択
3. 表示された設定をコピー

### 2-3. 環境変数の設定
1. プロジェクトルートの`.env.example`を`.env`にリネーム
2. 以下の内容を設定：

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-anon-key
```

## 3. データベース設定

### 3-1. Supabase CLIを使う場合（推奨）

#### CLIのインストール
```bash
npm install -g supabase
```

#### プロジェクトの初期化
```bash
# ローカル環境の初期化
npx supabase init

# リモートプロジェクトとの紐付け
npx supabase link --project-ref YOUR_PROJECT_ID
```

#### データベースマイグレーション実行
```bash
# マイグレーションファイルを実行
npx supabase db push
```

#### Edge Functionsの設定
```bash
# Gemini APIキーをシークレットとして設定
npx supabase secrets set GEMINI_API_KEY=your_api_key_here

# Edge Functionsをデプロイ
npx supabase functions deploy
```

### 3-2. Supabaseダッシュボードを使う場合

#### データベース設定
1. Supabaseダッシュボード > 「SQL Editor」を開く
2. 以下のマイグレーションファイルを順番に実行：
   - `supabase/migrations/20250101000001_initialize_base.sql`
   - `supabase/migrations/20250101000002_initialize_gemini.sql`
3. 各ファイルの内容をコピー&ペーストして「Run」ボタンで実行

#### Edge Functions設定
1. 「Edge Functions」ページを開く
2. 「Secrets」タブで以下を追加：
   - Key: `GEMINI_API_KEY`
   - Value: 取得したGemini APIキー

#### Edge Functionsデプロイ
1. 「Deploy a new function」> 「Via Editor」をクリック
2. `supabase/functions/gemini-image-generator/index.ts`の内容をコピー
3. Function name: `gemini-image-generator`
4. 「Deploy function」をクリック

## 4. 認証設定

### 4-1. メール認証の設定
1. Supabaseダッシュボード > 「Authentication」> 「Settings」
2. 「Confirm email」をオフにする（開発時）
3. **本番環境では**: [CUSTOMIZATION.md](./CUSTOMIZATION.md)を参照してカスタムSMTPを設定後、オンにすることを推奨


## 5. 動作確認

### 5-1. ユーザー登録
1. 「アカウント作成」をクリック
2. メールアドレスとパスワードを入力
3. 登録完了メールを確認（開発時は自動確認）

### 5-2. 画像生成テスト
1. ログイン後、「生成」タブを開く
2. プロンプトを入力（例: "A beautiful sunset over mountains"）
3. 「生成」ボタンをクリック
4. 画像が生成されることを確認

### 5-3. ギャラリー機能テスト
1. 「ギャラリー」タブで生成した画像を確認
2. いいね機能をテスト
3. 公開設定の変更をテスト

## 6. トラブルシューティング

### よくある問題

#### 1. APIキーエラー
- Gemini APIキーが正しく設定されているか確認
- 請求先アカウントが設定されているか確認

#### 2. データベース接続エラー
- Supabase URLとキーが正しく設定されているか確認
- マイグレーションが実行されているか確認

#### 3. Edge Functionsエラー
- Edge Functionsがデプロイされているか確認
- シークレットが正しく設定されているか確認

### ログの確認方法
```bash
# Supabase CLIでログを確認
npx supabase functions logs gemini-image-generator
```

## 7. デプロイ

### 7-1. GitHubリポジトリの準備
1. 新しいGitHubリポジトリを作成
2. ローカルリポジトリをGitHubに接続：
   ```bash
   git remote add origin https://github.com/your-username/your-repo.git
   git push -u origin main
   ```

### 7-2. Cloudflare Pagesでのデプロイ
1. [Cloudflare Pages](https://pages.cloudflare.com)にアクセス
2.サイドバーのコンピューティング（Workers）を選択
3.作成 > Pages を選択（Workersではなく）
  既存の Git リポジトリをインポートする > 始める
4. GitHubアカウントを連携
5. 作成したリポジトリを選択 > セットアップの開始
6. 以下の設定：
   - **Framework preset**: React/Vite（以下が自動設定される）
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`

### 7-3. シークレットの設定
Cloudflare Pagesのダッシュボードで以下を設定：

1. 「Settings」> 「変数とシークレット」を開く
2. 以下の環境変数を追加：
   - `VITE_SUPABASE_URL`: SupabaseプロジェクトのURL
   - `VITE_SUPABASE_PUBLISHABLE_KEY`: Supabaseの公開キー

### 7-4. デプロイの実行（シークレット設定後）
1. 「Deployments」タブで「Retry deployment」をクリック
2. デプロイが完了するまで待機
3. 生成されたURLでアプリケーションにアクセス

### 7-5. カスタムドメインの設定（オプション）
1. 「Custom domains」タブを開く
2. 「Set up a custom domain」をクリック
3. ドメイン名を入力して設定

## 次のステップ

セットアップ完了後は、[CUSTOMIZATION.md](./CUSTOMIZATION.md)を参照してカスタマイズを行うことが可能です。

## 費用について

### Gemini API
- **無料枠**: 月15リクエスト（画像生成）
- **詳細**: [Google AI Studio料金](https://aistudio.google.com/pricing)

### Supabase
- **無料枠あり**
- **詳細**: [Supabase料金](https://supabase.com/pricing)

### Cloudflare Pages
- **無料枠あり**
- **詳細**: [Cloudflare Pages料金](https://pages.cloudflare.com/pricing)

### Resend（メール送信）
- **無料枠あり**
- **詳細**: [Resend料金](https://resend.com/pricing)
