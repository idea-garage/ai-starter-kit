# ユーザー認証プラグイン

ユーザー認証・プロフィール管理機能を提供するプラグイン

## 機能

### 認証
- 新規登録
- ログイン
- Google認証
- パスワード再発行
- ログアウト

### マイページ
- プロフィール表示・更新
- パスワード更新

## 使用方法

```typescript
import { 
  AuthService, 
  ProfileService, 
  SignUpForm, 
  SignInForm,
  ProfileForm 
} from '@/plugins/user-auth';

// サービス初期化
const authService = new AuthService(supabaseClient);
const profileService = new ProfileService(supabaseClient);

// 新規登録
const signUpResponse = await authService.signUp({
  email: 'user@example.com',
  password: 'password123',
  confirmPassword: 'password123',
  displayName: 'ユーザー名'
});

// ログイン
const signInResponse = await authService.signIn({
  email: 'user@example.com',
  password: 'password123'
});

// Google認証
const googleResponse = await authService.signInWithGoogle();

// プロフィール更新
const profileResponse = await profileService.updateProfile(userId, {
  displayName: '新しい名前',
  bio: '自己紹介'
});
```

## 依存関係

- Supabase認証
- user_profiles テーブル
