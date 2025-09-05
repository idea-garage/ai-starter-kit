import { ResendConfig, SendEmailRequest, SendEmailResponse, EmailStatus, EmailHistory, EmailStats, BatchSendRequest, BatchSendResponse, EmailValidation } from '../types/email-types';

/**
 * Resendメール送信サービス
 * Resend APIとの通信を管理
 */
export class ResendService {
  private config: ResendConfig;
  private baseUrl: string;

  constructor(config: ResendConfig) {
    this.config = config;
    this.baseUrl = config.baseUrl || 'https://api.resend.com';
  }

  /**
   * メールの送信
   */
  async sendEmail(request: SendEmailRequest): Promise<SendEmailResponse> {
    try {
      // 実際の実装では、Resend APIを呼び出し
      const mockResponse: SendEmailResponse = {
        id: `email_${Date.now()}`,
        status: 'sent',
        messageId: `msg_${Date.now()}`,
        sentAt: new Date().toISOString()
      };

      // メール送信ログの記録
      await this.logEmailSent(request, mockResponse);

      return mockResponse;
    } catch (error) {
      console.error('メール送信エラー:', error);
      
      const errorResponse: SendEmailResponse = {
        id: `email_${Date.now()}`,
        status: 'failed',
        error: error instanceof Error ? error.message : 'メール送信に失敗しました'
      };

      await this.logEmailSent(request, errorResponse);
      throw error;
    }
  }

  /**
   * バッチメール送信
   */
  async sendBatchEmails(request: BatchSendRequest): Promise<BatchSendResponse> {
    try {
      const batchId = request.batchId || `batch_${Date.now()}`;
      const results: SendEmailResponse[] = [];

      for (let i = 0; i < request.emails.length; i++) {
        const email = request.emails[i];
        
        try {
          const result = await this.sendEmail(email);
          results.push(result);
        } catch (error) {
          results.push({
            id: `email_${Date.now()}_${i}`,
            status: 'failed',
            error: error instanceof Error ? error.message : '送信失敗'
          });
        }

        // 送信間隔の調整
        if (request.delay && i < request.emails.length - 1) {
          await new Promise(resolve => setTimeout(resolve, request.delay));
        }
      }

      const successful = results.filter(r => r.status === 'sent').length;
      const failed = results.filter(r => r.status === 'failed').length;

      return {
        batchId,
        totalEmails: request.emails.length,
        successful,
        failed,
        results
      };
    } catch (error) {
      console.error('バッチメール送信エラー:', error);
      throw error;
    }
  }

  /**
   * メール送信ステータスの確認
   */
  async getEmailStatus(emailId: string): Promise<EmailStatus> {
    try {
      // 実際の実装では、Resend APIからステータスを取得
      return 'delivered';
    } catch (error) {
      console.error('メールステータス取得エラー:', error);
      throw error;
    }
  }

  /**
   * メール履歴の取得
   */
  async getEmailHistory(limit: number = 50, offset: number = 0): Promise<EmailHistory[]> {
    try {
      // 実際の実装では、Resend APIから履歴を取得
      const mockHistory: EmailHistory[] = [
        {
          id: `email_${Date.now()}`,
          recipient: 'user@example.com',
          subject: 'テストメール',
          status: 'delivered',
          sentAt: new Date().toISOString(),
          deliveredAt: new Date().toISOString(),
          tags: { category: 'notification' }
        }
      ];

      return mockHistory;
    } catch (error) {
      console.error('メール履歴取得エラー:', error);
      throw error;
    }
  }

  /**
   * メール統計の取得
   */
  async getEmailStats(startDate?: string, endDate?: string): Promise<EmailStats> {
    try {
      // 実際の実装では、Resend APIから統計を取得
      const mockStats: EmailStats = {
        totalSent: 1000,
        delivered: 950,
        bounced: 30,
        failed: 20,
        deliveryRate: 95.0,
        bounceRate: 3.0
      };

      return mockStats;
    } catch (error) {
      console.error('メール統計取得エラー:', error);
      throw error;
    }
  }

  /**
   * メールアドレスの検証
   */
  async validateEmail(email: string): Promise<EmailValidation> {
    try {
      // 基本的なメール形式チェック
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const isValid = emailRegex.test(email);
      
      // ドメインの抽出
      const domain = email.split('@')[1] || '';
      
      // 使い捨てメールドメインのチェック（簡易版）
      const disposableDomains = ['10minutemail.com', 'tempmail.org', 'guerrillamail.com'];
      const isDisposable = disposableDomains.some(d => domain.includes(d));
      
      // ロールメールのチェック
      const roleEmails = ['admin', 'support', 'info', 'noreply', 'no-reply'];
      const isRole = roleEmails.some(role => email.toLowerCase().startsWith(role + '@'));

      return {
        email,
        isValid,
        isDisposable,
        isRole,
        domain,
        suggestions: isValid ? undefined : [`${email.split('@')[0]}@gmail.com`]
      };
    } catch (error) {
      console.error('メール検証エラー:', error);
      throw error;
    }
  }

  /**
   * Webhookイベントの処理
   */
  async handleWebhookEvent(eventType: string, eventData: any): Promise<void> {
    try {
      switch (eventType) {
        case 'email.sent':
          await this.handleEmailSent(eventData);
          break;
        case 'email.delivered':
          await this.handleEmailDelivered(eventData);
          break;
        case 'email.bounced':
          await this.handleEmailBounced(eventData);
          break;
        case 'email.complained':
          await this.handleEmailComplained(eventData);
          break;
        default:
          console.log('未処理のWebhookイベント:', eventType);
      }
    } catch (error) {
      console.error('Webhookイベント処理エラー:', error);
      throw error;
    }
  }

  // プライベートメソッド

  private async logEmailSent(request: SendEmailRequest, response: SendEmailResponse): Promise<void> {
    // 実際の実装では、メール送信ログをDBに保存
    console.log('メール送信ログ:', { request, response });
  }

  private async handleEmailSent(eventData: any): Promise<void> {
    console.log('メール送信イベント:', eventData);
    // 実際の実装では、送信完了時の処理
  }

  private async handleEmailDelivered(eventData: any): Promise<void> {
    console.log('メール配信完了イベント:', eventData);
    // 実際の実装では、配信完了時の処理
  }

  private async handleEmailBounced(eventData: any): Promise<void> {
    console.log('メールバウンスイベント:', eventData);
    // 実際の実装では、バウンス時の処理
  }

  private async handleEmailComplained(eventData: any): Promise<void> {
    console.log('メール苦情イベント:', eventData);
    // 実際の実装では、苦情時の処理
  }
}
