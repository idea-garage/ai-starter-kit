/**
 * 管理者サービス
 * エッジファンクションとの通信を担当
 */

import { 
  ChangeStatusRequest, 
  DeleteUserRequest, 
  SuspendUserRequest, 
  ManagementResponse, 
  UserListResponse,
  UserInfo 
} from '../types.ts';

export class AdminService {
  private baseUrl: string;

  constructor(baseUrl: string = '') {
    this.baseUrl = baseUrl;
  }

  /**
   * ユーザーステータスを変更
   */
  async changeUserStatus(request: ChangeStatusRequest, authToken: string): Promise<ManagementResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/functions/v1/admin-user-management`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          action: 'change-status',
          ...request
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'ユーザーステータスの変更に失敗しました');
      }

      return {
        success: true,
        message: data.message || 'ユーザーステータスを変更しました'
      };

    } catch (error) {
      console.error('ユーザーステータス変更エラー:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '不明なエラーが発生しました'
      };
    }
  }

  /**
   * ユーザーを削除
   */
  async deleteUser(request: DeleteUserRequest, authToken: string): Promise<ManagementResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/functions/v1/admin-user-management`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          action: 'delete-user',
          ...request
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'ユーザーの削除に失敗しました');
      }

      return {
        success: true,
        message: data.message || 'ユーザーを削除しました'
      };

    } catch (error) {
      console.error('ユーザー削除エラー:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '不明なエラーが発生しました'
      };
    }
  }

  /**
   * ユーザーを停止・再開
   */
  async suspendUser(request: SuspendUserRequest, authToken: string): Promise<ManagementResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/functions/v1/admin-user-management`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          action: 'suspend-user',
          ...request
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'ユーザーの停止・再開に失敗しました');
      }

      return {
        success: true,
        message: data.message || 'ユーザーのステータスを変更しました'
      };

    } catch (error) {
      console.error('ユーザー停止・再開エラー:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '不明なエラーが発生しました'
      };
    }
  }

  /**
   * ユーザー一覧を取得
   */
  async getUserList(supabaseClient: any): Promise<UserListResponse> {
    try {
      const { data, error } = await supabaseClient
        .from('user_settings')
        .select(`
          id,
          status,
          is_app_admin,
          created_at,
          updated_at,
          user_profiles!inner(email)
        `)
        .order('created_at', { ascending: false });

      if (error) {
        throw new Error(error.message);
      }

      // データを整形
      const users = data?.map((item: any) => ({
        id: item.id,
        email: item.user_profiles?.email || '',
        status: item.status,
        isAppAdmin: item.is_app_admin,
        createdAt: item.created_at,
        updatedAt: item.updated_at
      })) || [];

      return {
        success: true,
        users
      };

    } catch (error) {
      console.error('ユーザー一覧取得エラー:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '不明なエラーが発生しました'
      };
    }
  }

  /**
   * 認証トークンを取得
   */
  private async getAuthToken(): Promise<string> {
    // 実装は導入先で行う
    throw new Error('getAuthToken は導入先で実装してください');
  }
}
