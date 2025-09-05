/**
 * プロフィールサービス
 * ユーザープロフィール管理機能を提供
 */

import { UpdateProfileRequest, UserProfile } from '../types.ts';

export class ProfileService {
  private supabaseClient: any;

  constructor(supabaseClient: any) {
    this.supabaseClient = supabaseClient;
  }

  /**
   * プロフィールを取得
   */
  async getProfile(userId: string): Promise<UserProfile | null> {
    try {
      const { data, error } = await this.supabaseClient
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        throw new Error(error.message);
      }

      return data;

    } catch (error) {
      console.error('プロフィール取得エラー:', error);
      return null;
    }
  }

  /**
   * プロフィールを更新
   */
  async updateProfile(userId: string, request: UpdateProfileRequest): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await this.supabaseClient
        .from('user_profiles')
        .update({
          display_name: request.displayName,
          avatar_url: request.avatarUrl,
          bio: request.bio,
          updated_at: new Date().toISOString()
        })
        .eq('id', userId);

      if (error) {
        throw new Error(error.message);
      }

      return { success: true };

    } catch (error) {
      console.error('プロフィール更新エラー:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '不明なエラーが発生しました'
      };
    }
  }

  /**
   * プロフィールを作成
   */
  async createProfile(userId: string, email: string, displayName?: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await this.supabaseClient
        .from('user_profiles')
        .insert({
          id: userId,
          email: email,
          display_name: displayName || '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        });

      if (error) {
        throw new Error(error.message);
      }

      return { success: true };

    } catch (error) {
      console.error('プロフィール作成エラー:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '不明なエラーが発生しました'
      };
    }
  }
}
