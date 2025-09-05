/**
 * サブスクリプションサービス
 * エッジファンクションとの通信を担当
 */

import { SubscriptionRequest, SubscriptionResponse, SubscriptionHistory, PlanInfo } from '../types.ts';

export class SubscriptionService {
  private baseUrl: string;

  constructor(baseUrl: string = '') {
    this.baseUrl = baseUrl;
  }

  /**
   * サブスクリプションセッションを作成
   */
  async createSubscription(request: SubscriptionRequest, authToken: string): Promise<SubscriptionResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/functions/v1/stripe-create-subscription`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(request)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'サブスクリプションセッションの作成に失敗しました');
      }

      return {
        success: true,
        checkoutUrl: data.checkout_url,
        sessionId: data.session_id,
        message: data.message
      };

    } catch (error) {
      console.error('サブスクリプション作成エラー:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '不明なエラーが発生しました'
      };
    }
  }

  /**
   * サブスクリプション履歴を取得
   */
  async getSubscriptionHistory(userId: string, supabaseClient: any): Promise<SubscriptionHistory[]> {
    try {
      const { data, error } = await supabaseClient
        .from('user_subscriptions')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) {
        throw new Error(error.message);
      }

      return data || [];

    } catch (error) {
      console.error('サブスクリプション履歴取得エラー:', error);
      return [];
    }
  }

  /**
   * プラン一覧を取得
   */
  async getPlans(supabaseClient: any): Promise<PlanInfo[]> {
    try {
      const { data, error } = await supabaseClient
        .from('subscription_plans')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) {
        throw new Error(error.message);
      }

      return data || [];

    } catch (error) {
      console.error('プラン一覧取得エラー:', error);
      return [];
    }
  }

}
