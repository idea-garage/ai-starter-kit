/**
 * 管理者ユーザー管理プラグインの型定義
 */

// ユーザー情報
export interface UserInfo {
  id: string;
  email: string;
  status: 'active' | 'suspended' | 'pending';
  isAppAdmin: boolean;
  createdAt: string;
  updatedAt: string;
}

// ユーザーステータス変更リクエスト
export interface ChangeStatusRequest {
  userId: string;
  status: 'approved' | 'rejected';
}

// ユーザー削除リクエスト
export interface DeleteUserRequest {
  deleteUserId: string;
}

// ユーザー停止・再開リクエスト
export interface SuspendUserRequest {
  userId: string;
  status: 'active' | 'suspended';
}

// 管理操作レスポンス
export interface ManagementResponse {
  success: boolean;
  message?: string;
  error?: string;
}

// ユーザー一覧レスポンス
export interface UserListResponse {
  success: boolean;
  users?: UserInfo[];
  error?: string;
}

// 管理操作の種類
export type ManagementAction = 'change-status' | 'delete-user' | 'suspend-user';
