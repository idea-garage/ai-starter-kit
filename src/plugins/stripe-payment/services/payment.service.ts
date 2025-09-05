/**
 * 決済サービス
 * エッジファンクションとの通信を担当
 */

import { PaymentRequest, PaymentResponse, PaymentHistory } from '../types.ts';

export class PaymentService {
  private baseUrl: string;

  constructor(baseUrl: string = '') {
    this.baseUrl = baseUrl;
  }

  /**
   * 決済セッションを作成
   */
  async createPayment(request: PaymentRequest, authToken: string): Promise<PaymentResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/functions/v1/stripe-create-payment-intent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(request)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '決済セッションの作成に失敗しました');
      }

      return {
        success: true,
        checkoutUrl: data.checkout_url,
        sessionId: data.session_id,
        message: data.message
      };

    } catch (error) {
      console.error('決済作成エラー:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '不明なエラーが発生しました'
      };
    }
  }

  /**
   * 決済履歴を取得
   */
  async getPaymentHistory(userId: string, supabaseClient: any): Promise<PaymentHistory[]> {
    try {
      const { data, error } = await supabaseClient
        .from('stripe_payments')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) {
        throw new Error(error.message);
      }

      return data || [];

    } catch (error) {
      console.error('決済履歴取得エラー:', error);
      return [];
    }
  }

}