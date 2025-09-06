# エッジファンクション経由のSupabase管理APIアクセス

## 概要
エッジファンクションをプロキシとして使用してSupabase管理APIにアクセスする方法です。PAT（Personal Access Token）をサーバーサイドで安全に管理できます。

## アーキテクチャ

```
フロントエンド → Supabase Edge Function → Supabase Management API
                (PAT使用)              (PAT使用)
```

## 1. エッジファンクションの設定

### 環境変数の設定
Supabaseダッシュボードで以下の環境変数を設定：

```bash
SUPABASE_PROJECT_ID=your_project_id
SUPABASE_PAT=your_personal_access_token
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### エッジファンクションのデプロイ
```bash
supabase functions deploy admin-api-proxy
```

## 2. フロントエンドでの使用

### サービス層での呼び出し
```typescript
import { adminApiService } from '@/features/appadmin/services/admin-api.service';

// テーブル情報を取得
const tables = await adminApiService.getTablesInfo();

// エッジファンクション情報を取得
const functions = await adminApiService.getEdgeFunctions();

// ストレージ情報を取得
const storage = await adminApiService.getStorageBuckets();
```

### エッジファンクションの呼び出し
```typescript
const response = await supabase.functions.invoke('admin-api-proxy', {
  body: {
    endpoint: 'tables',
    method: 'GET',
  },
});
```

## 3. セキュリティ機能

### 認証チェック
- JWTトークンの検証
- ユーザーの存在確認

### 管理者権限チェック
```sql
-- user_profilesテーブルでrole='admin'をチェック
SELECT role FROM user_profiles WHERE user_id = auth.uid();
```

### CORS設定
- 適切なCORSヘッダーの設定
- プリフライトリクエストの処理

## 4. 利用可能なエンドポイント

### テーブル管理
- `GET /tables` - テーブル一覧
- `GET /tables/{table_id}` - テーブル詳細

### エッジファンクション
- `GET /functions` - ファンクション一覧
- `GET /functions/{function_id}` - ファンクション詳細

### ストレージ
- `GET /storage/buckets` - バケット一覧
- `GET /storage/buckets/{bucket_id}` - バケット詳細

### ログ・監視
- `GET /logs` - ログ一覧
- `GET /database` - データベース情報
- `GET /auth` - 認証設定

## 5. エラーハンドリング

### よくあるエラー
1. **401 Unauthorized**
   - JWTトークンが無効
   - ユーザーが存在しない

2. **403 Forbidden**
   - 管理者権限がない
   - user_profilesテーブルにレコードがない

3. **500 Internal Server Error**
   - PATが無効
   - プロジェクトIDが間違っている

### デバッグ方法
```typescript
// エッジファンクションのログを確認
const response = await supabase.functions.invoke('admin-api-proxy', {
  body: { endpoint: 'tables' }
});

if (response.error) {
  console.error('Function error:', response.error);
}
```

## 6. 利点

### セキュリティ
- PATをクライアントサイドに露出しない
- サーバーサイドでの認証・認可
- 適切なCORS設定

### パフォーマンス
- エッジファンクションの高速実行
- キャッシュ機能の活用可能

### メンテナンス性
- 中央集権的なAPI管理
- ログの一元管理
- エラーハンドリングの統一

## 7. トラブルシューティング

### 環境変数の確認
```bash
# Supabase CLIで環境変数を確認
supabase secrets list
```

### エッジファンクションのログ確認
```bash
# リアルタイムログを確認
supabase functions logs admin-api-proxy --follow
```

### デプロイメントの確認
```bash
# エッジファンクションの一覧を確認
supabase functions list
```

## 8. 代替案

### 直接PAT使用
- クライアントサイドでPATを使用（非推奨）
- セキュリティリスクが高い

### RPC関数使用
- データベース内でRPC関数を定義
- adminスキーマの公開が必要

### カスタムAPI
- 独自のAPIサーバーを構築
- より複雑な実装が必要
