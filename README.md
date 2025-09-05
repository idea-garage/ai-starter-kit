# Bananano テンプレートアプリ

Nano Banana(Gemini 2.5 Flash Image)による画像生成プラグインのテンプレートアプリです。
ご自由にカスタマイズしてご利用いただけます。

## 同梱内容

- bananano プラグイン、UI
  Gemini 2.5 Flash Image(nano-banana)による画像生成プラグイン

## セットアップ手順

**初めての方へ**
'bash'とある部分は、ターミナル(Mac) やPowerShell(Windows) で実行

### 1. Gemini APIキーの取得
1. [Google AI Studio](https://aistudio.google.com/apikey)にアクセス
2. 「+APIキーを作成」でAPIキーを取得（後のステップで使用）
3. 「お支払い情報を設定」で請求先アカウントと紐づけ
   - 予算アラートの設定を推奨

### 2. Supabase の設定

#### 2-1. クライアント設定
1. Supabaseアカウントを取得
2. 任意名でプロジェクト作成
3. Supabaseダッシュボード上部の"connect"にて、"React" "Vite"を選択
4. `.env.example`を`.env`にリネームし、以下を設定：
```typescript
const SUPABASE_URL = "https://your-project-ref.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "your-supabase-anon-key";
```

#### 2-2. データベース設定

**A. Supabase CLIを使う場合**
```bash
# ローカル環境の初期化
npx supabase init

# リモートプロジェクトとの紐付け
npx supabase link --project-ref YOUR_PROJECT_ID

# データベースマイグレーション実行
npx supabase db push

# Edge Functions シークレット設定（取得済みのAPIキーを記載）
npx supabase secrets set GEMINI_API_KEY=your_api_key_here

# Edge Functions デプロイ
npx supabase functions deploy
```

**B. Supabaseダッシュボードを使う場合**
1. **データベース設定：**
   - Supabaseダッシュボード > SQL Editor
   - `supabase/migrations/20250101000001_create_sg_image_generations.sql`の内容をコピー&ペースト
   - 「Run」ボタンで実行

2. **Edge Functions 設定：**
   - Edge Functions > Secrets に以下を追加：
     - Key: `GEMINI_API_KEY`
     - Value: 取得したAPIキー

3. **Edge Functions デプロイ：**
  Edge Functions ページで
  - Deploy a new function / Via Editotr をクリック
  - index.ts に supabase/functions/gemini-image-generator/index.ts の内容を貼り付け
  - 'Function name' に 'gemini-image-generator' と入力
  - 'Deploy function' を押す


#### 2-3. 認証設定
Authentication > Sign in / Providers > Confirm email をオフ
（カスタムSMTPを設定後、オンにすることを推奨）

### 3. 依存関係のインストール
```bash
npm install
```

### 4. 開発サーバーの起動
```bash
npm run dev
```

http://localhost:8080/ でプレビューできます

## デプロイ

### 1. GitHubリポジトリの準備
1. 新しいGitHubリポジトリを作成
2. ローカルリポジトリをGitHubに接続：
   ```bash
   git remote add origin https://github.com/your-username/your-repo.git
   git push -u origin main
   ```

### 2. Cloudflare Pagesでのデプロイ
1. Cloudflare PagesでGitHubリポジトリを接続
2. 以下の環境変数をシークレット設定で追加：
   - `VITE_SUPABASE_URL`: SupabaseプロジェクトのURL
   - `VITE_SUPABASE_PUBLISHABLE_KEY`: Supabaseの公開キー

## 備考

"コミュニティギャラリー" にはサンプルイメージを掲載しています。
カスタマイズしてご利用いただけます。