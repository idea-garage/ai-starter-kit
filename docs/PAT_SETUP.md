# Supabase PAT (Personal Access Token) 設定ガイド

## 概要
Supabase管理画面でPATを使用してSupabase管理APIにアクセスする方法です。

## 1. PATの取得

### SupabaseダッシュボードでPATを作成
1. [Supabase Dashboard](https://supabase.com/dashboard)にログイン
2. 右上のプロフィールアイコンをクリック
3. "Access Tokens"を選択
4. "Generate new token"をクリック
5. トークン名を入力（例: "Admin Panel Access"）
6. スコープを選択：
   - `projects:read` - プロジェクト情報の読み取り
   - `projects:write` - プロジェクトの変更（必要に応じて）
7. "Generate token"をクリック
8. 生成されたトークンをコピー（再表示されません）

## 2. 環境変数の設定

### `.env.local`ファイルに追加
```bash
# Supabase基本設定
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key

# Supabase管理API用
VITE_SUPABASE_PROJECT_ID=your_project_id
VITE_SUPABASE_PAT=your_personal_access_token
```

### プロジェクトIDの取得方法
1. Supabaseダッシュボードでプロジェクトを選択
2. Settings > General
3. "Reference ID"がプロジェクトID

## 3. 使用方法

### 管理APIサービスの使用
```typescript
import { adminApiService } from '@/features/appadmin/services/admin-api.service';

// テーブル情報を取得
const tables = await adminApiService.getTablesInfoViaManagementAPI();

// エッジファンクション情報を取得
const functions = await adminApiService.getEdgeFunctionsViaManagementAPI();

// ストレージ情報を取得
const storage = await adminApiService.getStorageViaManagementAPI();
```

## 4. セキュリティ考慮事項

### PATの保護
- PATは機密情報として扱う
- 環境変数に保存し、バージョン管理に含めない
- 定期的にローテーションする
- 必要最小限のスコープのみ付与する

### アクセス制御
- 管理画面へのアクセスは管理者のみに制限
- フロントエンドでの認証チェックを実装
- PATはサーバーサイドでのみ使用することを推奨

## 5. 利用可能なAPIエンドポイント

### テーブル管理
- `GET /projects/{project_id}/tables` - テーブル一覧
- `GET /projects/{project_id}/tables/{table_id}` - テーブル詳細

### エッジファンクション
- `GET /projects/{project_id}/functions` - ファンクション一覧
- `GET /projects/{project_id}/functions/{function_id}` - ファンクション詳細

### ストレージ
- `GET /projects/{project_id}/storage/buckets` - バケット一覧
- `GET /projects/{project_id}/storage/buckets/{bucket_id}` - バケット詳細

### ログ
- `GET /projects/{project_id}/logs` - ログ一覧

## 6. トラブルシューティング

### よくあるエラー
1. **401 Unauthorized**
   - PATが正しく設定されているか確認
   - PATのスコープが適切か確認

2. **403 Forbidden**
   - プロジェクトIDが正しいか確認
   - PATに必要な権限があるか確認

3. **404 Not Found**
   - APIエンドポイントが正しいか確認
   - プロジェクトが存在するか確認

### デバッグ方法
```typescript
// 環境変数の確認
console.log('Project ID:', process.env.VITE_SUPABASE_PROJECT_ID);
console.log('PAT exists:', !!process.env.VITE_SUPABASE_PAT);

// APIレスポンスの確認
const response = await adminApiService.getTablesInfoViaManagementAPI();
console.log('Response:', response);
```

## 7. 代替案

### Service Role Keyの使用
PATの代わりにService Role Keyを使用することも可能：

```bash
VITE_SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

ただし、Service Role Keyはより強力な権限を持つため、セキュリティリスクが高いです。

### カスタムAPIエンドポイント
独自のAPIエンドポイントを作成してSupabase管理APIをプロキシする方法もあります。
