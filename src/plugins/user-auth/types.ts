/**
 * ユーザー認証プラグインの型定義
 */

// 新規登録リクエスト
export interface SignUpRequest {
  email: string;
  password: string;
  confirmPassword: string;
  displayName?: string;
}

// ログインリクエスト
export interface SignInRequest {
  email: string;
  password: string;
}

// パスワード再発行リクエスト
export interface ResetPasswordRequest {
  email: string;
}

// パスワード更新リクエスト
export interface UpdatePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

// プロフィール更新リクエスト
export interface UpdateProfileRequest {
  displayName?: string;
  avatarUrl?: string;
  bio?: string;
}

// 認証レスポンス
export interface AuthResponse {
  success: boolean;
  user?: any;
  session?: any;
  message?: string;
  error?: string;
}

// ユーザープロフィール
export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  createdAt: string;
  updatedAt: string;
}

// Google認証オプション
export interface GoogleAuthOptions {
  redirectTo?: string;
}
