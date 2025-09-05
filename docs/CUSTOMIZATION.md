# カスタマイズガイド

このドキュメントでは、Bananano Templateのカスタマイズ方法について説明します。

## 概要

Bananano Templateは、AI画像生成機能を持つWebアプリケーションのテンプレートです。React + TypeScript + Supabaseをベースに構築されており、モジュラー設計により簡単にカスタマイズできます。

## プロジェクト構成

```
bananano-template/
├── src/
│   ├── features/                    # 機能別ディレクトリ
│   │   ├── auth/                   # 認証機能
│   │   │   ├── components/         # 認証関連コンポーネント
│   │   │   └── Index.tsx          # メインページ
│   │   ├── main/                   # メインアプリ機能
│   │   │   ├── components/         # メインアプリコンポーネント
│   │   │   └── AppPage.tsx        # アプリページ
│   │   ├── my-gallery/             # 自分のギャラリー
│   │   │   └── components/         # ギャラリーコンポーネント
│   │   ├── public-gallery/         # 公開ギャラリー
│   │   │   ├── components/         # 公開ギャラリーコンポーネント
│   │   │   ├── data/              # モックデータ
│   │   │   ├── hooks/             # カスタムフック
│   │   │   └── services/          # APIサービス
│   │   └── shared/                 # 共通コンポーネント
│   │       ├── components/         # 共通コンポーネント
│   │       └── ui/                # UIコンポーネント
│   ├── plugins/                    # プラグインシステム
│   │   ├── base/                  # ベースプラグイン
│   │   └── gemini-images/         # 画像生成プラグイン
│   ├── integrations/              # 外部サービス統合
│   └── config/                    # 設定ファイル
├── supabase/
│   ├── migrations/                # データベースマイグレーション
│   └── functions/                 # Edge Functions
└── docs/                         # ドキュメント
```

## プラグインシステム

### ベースプラグイン (`plugins/base/`)
- 認証機能
- 基本的なUIコンポーネント
- 共通サービス

### 画像生成プラグイン (`plugins/gemini-images/`)
- Google Gemini API統合
- 画像生成・編集機能
- ストレージ管理

## データベース構成

### ベース機能 (`20250101000001_initialize_base.sql`)

#### テーブル
- **`user_profiles`** - ユーザープロファイル（公開情報）
  - `id`, `display_name`, `avatar_url`, `bio`, `website_url`, `location`
- **`user_settings`** - ユーザー設定（非公開）
  - `id`, `email_notifications`, `push_notifications`, `theme_preference`, `language`

#### ストレージバケット
- **`fb-image-generation`** - 画像ファイル保存用

### 画像生成機能 (`20250101000002_initialize_gemini.sql`)

#### テーブル
- **`fb_image_generations`** - 画像生成履歴
  - `id`, `user_id`, `url`, `prompt`, `generation_mode`, `tool_name`, `provider`, `model_name`, `visibility`
- **`fb_image_likes`** - いいね機能
  - `id`, `user_id`, `image_id`

#### 機能
- 画像生成・編集・合成
- いいね機能
- 公開・非公開設定
- プロファイル連携

## Edge Functions

### 画像生成 (`gemini-image-generator/`)
- **機能**: Google Gemini APIを使用した画像生成
- **エンドポイント**: `/functions/v1/gemini-image-generator`
- **環境変数**: `GEMINI_API_KEY`

#### 対応機能
- テキストから画像生成
- 画像編集・リミックス
- スタイル転送
- 画像合成

## カスタマイズ例

### 1. 新しい機能の追加
```typescript
// src/features/new-feature/
├── components/
│   └── NewFeatureComponent.tsx
├── hooks/
│   └── useNewFeature.ts
├── services/
│   └── newFeature.service.ts
└── types/
    └── newFeature.types.ts
```

### 2. 新しいAPIエンドポイントの追加
```typescript
// src/features/your-feature/services/yourFeature.service.ts
export class YourFeatureService {
  static async getData() {
    const { data, error } = await supabase
      .from('your_table')
      .select('*');
    return { data, error };
  }
}
```

## 設定ファイル

### アプリ設定 (`src/config/app.ts`)
```typescript
export const getAppName = () => "Your App Name";
export const getAppDescription = () => "Your app description";
```

### 環境変数 (`.env`)
```bash
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## デプロイ

### 開発環境
```bash
npm run dev
```

### 本番環境
```bash
npm run build
npm run preview
```

### Supabaseデプロイ
```bash
npx supabase db push
npx supabase functions deploy
```

## トラブルシューティング

### よくある問題
1. **認証エラー**: RLSポリシーを確認
2. **画像アップロードエラー**: ストレージバケットの設定を確認
3. **API呼び出しエラー**: Edge Functionsのデプロイ状況を確認

### ログの確認
- ブラウザの開発者ツール
- Supabaseダッシュボードのログ
- Edge Functionsのログ

## 認証プロバイダーの設定（オプション）

### Googleログインの設定

#### 1. Google Cloud Consoleでの設定
1. [Google Cloud Console](https://console.cloud.google.com)にアクセス
2. 新しいプロジェクトを作成または既存プロジェクトを選択
3. 「APIとサービス」> 「認証情報」を開く
4. 「+認証情報を作成」> 「OAuth 2.0 クライアント ID」を選択
5. アプリケーションの種類を「ウェブアプリケーション」に設定
6. 承認済みのリダイレクト URIに以下を追加：
   ```
   https://your-project-ref.supabase.co/auth/v1/callback
   ```
7. クライアントIDとクライアントシークレットをコピー

#### 2. Supabaseでの設定
1. Supabaseダッシュボード > 「Authentication」> 「Providers」
2. 「Google」を有効化
3. 取得したクライアントIDとクライアントシークレットを入力
4. 「Save」をクリック

## メール送信設定（オプション）

### Resendを使用したメール設定

#### 1. Resendアカウントの作成
1. [Resend](https://resend.com)にアクセス
2. アカウントを作成
3. ドメインを追加（例: `your-domain.com`）
4. DNS設定を完了してドメインを認証

#### 2. APIキーの取得
1. Resendダッシュボード > 「API Keys」
2. 「Create API Key」をクリック
3. APIキー名を入力（例: `supabase-smtp`）
4. 生成されたAPIキーをコピー

#### 3. Supabaseでの設定
1. Supabaseダッシュボード > 「Authentication」> 「Settings」
2. 「SMTP Settings」セクションを開く
3. 以下の設定を入力：
   - **Enable custom SMTP**: オン
   - **SMTP Host**: `smtp.resend.com`
   - **SMTP Port**: `587`
   - **SMTP User**: `resend`
   - **SMTP Pass**: 取得したAPIキー
   - **SMTP Admin Email**: `noreply@your-domain.com`
   - **SMTP Sender Name**: アプリ名（例: `Bananano App`）

#### 4. メール認証の有効化
1. 「Confirm email」をオンにする
2. 「Save」をクリック

### メールテンプレートのカスタマイズ

#### 1. 認証メールテンプレート
1. Supabaseダッシュボード > 「Authentication」> 「Email Templates」
2. 「Confirm signup」テンプレートを選択
3. HTMLとテキストをカスタマイズ
4. 「Save」をクリック

#### 2. パスワードリセットテンプレート
1. 「Reset password」テンプレートを選択
2. HTMLとテキストをカスタマイズ
3. 「Save」をクリック

## サポート

カスタマイズに関する質問や問題がある場合は、以下を確認してください：
- [Supabase公式ドキュメント](https://supabase.com/docs)
- [React公式ドキュメント](https://react.dev)
- [TypeScript公式ドキュメント](https://www.typescriptlang.org/docs)

---

このテンプレートは自由にカスタマイズ可能です。プロジェクトの要件に合わせて機能を追加・削除・変更してください。
