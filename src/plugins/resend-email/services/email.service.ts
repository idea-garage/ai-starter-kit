/**
 * メールサービス
 * エッジファンクションとの通信を担当
 */

import { EmailRequest, EmailResponse, EmailHistory } from '../types.ts';

export class EmailService {
  private baseUrl: string;

  constructor(baseUrl: string = '') {
    this.baseUrl = baseUrl;
  }

  /**
   * メールを送信
   */
  async sendEmail(request: EmailRequest, authToken: string): Promise<EmailResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/functions/v1/resend-email-handler`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          action: 'send',
          ...request
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'メール送信に失敗しました');
      }

      return {
        success: true,
        queueId: data.queueId,
        message: data.message
      };

    } catch (error) {
      console.error('メール送信エラー:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : '不明なエラーが発生しました'
      };
    }
  }


  /**
   * 送信キューを処理
   */
  async processQueue(authToken: string): Promise<{ processed: number; errors: number }> {
    try {
      const response = await fetch(`${this.baseUrl}/functions/v1/resend-email-handler`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({ action: 'process' })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'キュー処理に失敗しました');
      }

      return {
        processed: data.processed || 0,
        errors: data.errors || 0
      };

    } catch (error) {
      console.error('キュー処理エラー:', error);
      return { processed: 0, errors: 1 };
    }
  }

}