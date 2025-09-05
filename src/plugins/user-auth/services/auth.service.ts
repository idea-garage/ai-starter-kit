/**
 * 認証サービス
 * Supabase認証機能を提供
 */

import { 
  SignUpRequest, 
  SignInRequest, 
  ResetPasswordRequest, 
  UpdatePasswordRequest,
  AuthResponse,
  GoogleAuthOptions 
} from '../types.ts';

export class AuthService {
  private supabaseClient: any;

  constructor(supabaseClient: any) {
    this.supabaseClient = supabaseClient;
  }

  /**
   * 新規登録
   */
  async signUp(request: SignUpRequest): Promise<AuthResponse> {
    try {
      // パスワード確認
      if (request.password !== request.confirmPassword) {
        return {
          success: false,
          error: 'パスワードが一致しません'
        };
      }

      // パスワード強度チェック
      if (request.password.length < 6) {
        return {
          success: false,
          error: 'パスワードは6文字以上で入力してください'
        };
      }

      const { data, error } = await this.supabaseClient.auth.signUp({
        email: request.email,
        password: request.password,
        options: {
          data: {
            display_name: request.displayName || ''
          }
        }
      });

      if (error) {
        return {
          success: false,
          error: error.message
        };
      }

      return {
        success: true,
        user: data.user,
        session: data.session,
        message: '登録が完了しました。確認メールを送信しました。'
      };

    } catch (error) {
      console.error('新規登録エラー:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '不明なエラーが発生しました'
      };
    }
  }

  /**
   * ログイン
   */
  async signIn(request: SignInRequest): Promise<AuthResponse> {
    try {
      const { data, error } = await this.supabaseClient.auth.signInWithPassword({
        email: request.email,
        password: request.password
      });

      if (error) {
        return {
          success: false,
          error: error.message
        };
      }

      return {
        success: true,
        user: data.user,
        session: data.session,
        message: 'ログインしました'
      };

    } catch (error) {
      console.error('ログインエラー:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '不明なエラーが発生しました'
      };
    }
  }

  /**
   * Google認証
   */
  async signInWithGoogle(options?: GoogleAuthOptions): Promise<AuthResponse> {
    try {
      const { data, error } = await this.supabaseClient.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: options?.redirectTo || window.location.origin
        }
      });

      if (error) {
        return {
          success: false,
          error: error.message
        };
      }

      return {
        success: true,
        message: 'Google認証を開始しました'
      };

    } catch (error) {
      console.error('Google認証エラー:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '不明なエラーが発生しました'
      };
    }
  }

  /**
   * パスワード再発行
   */
  async resetPassword(request: ResetPasswordRequest): Promise<AuthResponse> {
    try {
      const { error } = await this.supabaseClient.auth.resetPasswordForEmail(
        request.email,
        {
          redirectTo: `${window.location.origin}/reset-password`
        }
      );

      if (error) {
        return {
          success: false,
          error: error.message
        };
      }

      return {
        success: true,
        message: 'パスワード再発行メールを送信しました'
      };

    } catch (error) {
      console.error('パスワード再発行エラー:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '不明なエラーが発生しました'
      };
    }
  }

  /**
   * パスワード更新
   */
  async updatePassword(request: UpdatePasswordRequest): Promise<AuthResponse> {
    try {
      // パスワード確認
      if (request.newPassword !== request.confirmPassword) {
        return {
          success: false,
          error: '新しいパスワードが一致しません'
        };
      }

      // パスワード強度チェック
      if (request.newPassword.length < 6) {
        return {
          success: false,
          error: 'パスワードは6文字以上で入力してください'
        };
      }

      const { error } = await this.supabaseClient.auth.updateUser({
        password: request.newPassword
      });

      if (error) {
        return {
          success: false,
          error: error.message
        };
      }

      return {
        success: true,
        message: 'パスワードを更新しました'
      };

    } catch (error) {
      console.error('パスワード更新エラー:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '不明なエラーが発生しました'
      };
    }
  }

  /**
   * ログアウト
   */
  async signOut(): Promise<AuthResponse> {
    try {
      const { error } = await this.supabaseClient.auth.signOut();

      if (error) {
        return {
          success: false,
          error: error.message
        };
      }

      return {
        success: true,
        message: 'ログアウトしました'
      };

    } catch (error) {
      console.error('ログアウトエラー:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '不明なエラーが発生しました'
      };
    }
  }

  /**
   * 現在のユーザーを取得
   */
  async getCurrentUser(): Promise<any> {
    try {
      const { data: { user } } = await this.supabaseClient.auth.getUser();
      return user;
    } catch (error) {
      console.error('ユーザー取得エラー:', error);
      return null;
    }
  }

  /**
   * 認証状態の変更を監視
   */
  onAuthStateChange(callback: (event: string, session: any) => void) {
    return this.supabaseClient.auth.onAuthStateChange(callback);
  }
}
