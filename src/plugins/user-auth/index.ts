/**
 * ユーザー認証プラグイン
 * 認証・プロフィール管理機能を提供
 */

export { AuthService } from './services/auth.service.ts';
export { ProfileService } from './services/profile.service.ts';

export { SignUpForm } from './components/SignUpForm.tsx';
export { SignInForm } from './components/SignInForm.tsx';
export { ResetPasswordForm } from './components/ResetPasswordForm.tsx';
export { PasswordResetModal } from './components/PasswordResetModal.tsx';
export { ProfileForm } from './components/ProfileForm.tsx';
export { PasswordUpdateForm } from './components/PasswordUpdateForm.tsx';
export { PasswordChangeDialog } from './components/PasswordChangeDialog.tsx';
export { UserAvatar } from './components/UserAvatar.tsx';

export type {
  SignUpRequest,
  SignInRequest,
  ResetPasswordRequest,
  UpdatePasswordRequest,
  UpdateProfileRequest,
  AuthResponse,
  UserProfile,
  GoogleAuthOptions
} from './types.ts';
