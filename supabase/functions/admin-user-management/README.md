# Admin User Management

管理者によるユーザー管理機能（ステータス変更・削除）

## 機能

- **ユーザーステータス変更**: 承認・却下（管理者権限の付与・剥奪）
- **ユーザー削除**: プロフィール・設定・認証の完全削除
- **ユーザー停止・再開**: アクティブ・停止状態の切り替え

## 環境変数

- `SUPABASE_URL`: SupabaseプロジェクトURL
- `SUPABASE_SERVICE_ROLE_KEY`: サービスロールキー

## データベース依存

- `user_settings`: 管理者権限チェック（`is_app_admin`）
- `user_profiles`: ユーザープロフィール
- `auth.users`: 認証ユーザー

## デプロイ

```bash
supabase functions deploy admin-user-management
```
