# 管理者ユーザー管理プラグイン

管理者ユーザー管理機能を提供するプラグイン

## 機能

- ユーザー一覧表示
- ユーザーステータス変更（承認・拒否）
- ユーザー削除
- ユーザー停止・再開

## 使用方法

```typescript
import { AdminService, UserManagement } from '@/plugins/admin-user-management';

// サービス初期化
const adminService = new AdminService('https://your-project.supabase.co');

// ユーザーステータス変更
const response = await adminService.changeUserStatus({
  userId: 'user-id',
  status: 'approved'
});

// ユーザー削除
const deleteResponse = await adminService.deleteUser({
  deleteUserId: 'user-id'
});

// ユーザー停止
const suspendResponse = await adminService.suspendUser({
  userId: 'user-id',
  status: 'suspended'
});
```

## 依存関係

- admin-user-managementエッジファンクション
- Supabase認証（管理者権限必要）