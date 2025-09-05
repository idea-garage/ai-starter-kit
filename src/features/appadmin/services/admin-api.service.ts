import { supabase } from "@/integrations/supabase/client";

interface AdminApiResponse<T> {
  data: T | null;
  error: string | null;
}

class AdminApiService {
  private async makeRequest<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<AdminApiResponse<T>> {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      // console.log('session?.access_token:', session?.access_token);
      
      if (!session?.access_token) {
        return { 
          data: null, 
          error: '認証が必要です。ログインしてください。' 
        };
      }

      // エッジファンクション経由でSupabase管理APIにアクセス
      const response = await supabase.functions.invoke('admin-api-proxy', {
        body: {
          endpoint,
          method: options.method || 'GET',
          body: options.body,
        },
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
        },
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      return { data: response.data, error: null };
    } catch (error) {
      return { 
        data: null, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Supabase管理API経由でテーブル情報を取得
  async getTablesInfo() {
    return this.makeRequest('tables');
  }

  // Supabase管理API経由でテーブル詳細を取得
  async getTableDetails(tableId: string) {
    return this.makeRequest(`tables/${tableId}`);
  }

  // Supabase管理API経由でエッジファンクション情報を取得
  async getEdgeFunctions() {
    return this.makeRequest('functions');
  }

  // Supabase管理API経由でエッジファンクション詳細を取得
  async getEdgeFunctionDetails(functionId: string) {
    return this.makeRequest(`functions/${functionId}`);
  }

  // Supabase管理API経由でストレージ情報を取得
  async getStorageBuckets() {
    return this.makeRequest('storage/buckets');
  }

  // Supabase管理API経由でストレージバケット詳細を取得
  async getStorageBucketDetails(bucketId: string) {
    return this.makeRequest(`storage/buckets/${bucketId}`);
  }

  // Supabase管理API経由でログを取得
  async getLogs() {
    return this.makeRequest('logs');
  }

  // Supabase管理API経由でプロジェクト情報を取得
  async getProjectInfo() {
    return this.makeRequest('');
  }

  // Supabase管理API経由でデータベース情報を取得
  async getDatabaseInfo() {
    return this.makeRequest('database');
  }

  // Supabase管理API経由で認証設定を取得
  async getAuthSettings() {
    return this.makeRequest('auth');
  }

  // Supabase管理API経由でRLSポリシーを取得
  async getRLSPolicies() {
    return this.makeRequest('rls-policies');
  }

  // Supabase管理API経由でインデックス情報を取得
  async getIndexes() {
    return this.makeRequest('indexes');
  }

  // Supabase管理API経由でエラーログを取得
  async getErrorLogs() {
    return this.makeRequest('error-logs');
  }

  // Supabase管理API経由でログ統計を取得
  async getLogStats() {
    return this.makeRequest('log-stats');
  }

}

export const adminApiService = new AdminApiService();
