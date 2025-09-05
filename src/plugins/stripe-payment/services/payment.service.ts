import { StripeService } from './stripe.service';
import { PaymentRequest, PaymentResponse, CreateSubscriptionRequest, Subscription, BillingHistory, StripeConfig } from '../types/payment-types';

/**
 * 決済サービス
 * 決済関連のビジネスロジックを管理
 */
export class PaymentService {
  private stripeService: StripeService;

  constructor(config: StripeConfig) {
    this.stripeService = new StripeService(config);
  }

  /**
   * 決済の実行
   */
  async processPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      // バリデーション
      this.validatePaymentRequest(request);

      // Stripe決済セッションの作成
      const response = await this.stripeService.createPaymentSession(request);

      // 決済ログの記録（実際の実装ではDBに保存）
      await this.logPaymentAttempt(request, response);

      return response;
    } catch (error) {
      console.error('決済処理エラー:', error);
      throw error;
    }
  }

  /**
   * 決済ステータスの確認
   */
  async checkPaymentStatus(paymentIntentId: string): Promise<string> {
    try {
      const status = await this.stripeService.getPaymentStatus(paymentIntentId);
      
      // ステータス変更の通知（実際の実装ではWebSocketやメール送信）
      await this.notifyPaymentStatusChange(paymentIntentId, status);

      return status;
    } catch (error) {
      console.error('決済ステータス確認エラー:', error);
      throw error;
    }
  }

  /**
   * サブスクリプションの作成
   */
  async createSubscription(request: CreateSubscriptionRequest): Promise<Subscription> {
    try {
      // バリデーション
      this.validateSubscriptionRequest(request);

      // Stripeサブスクリプションの作成
      const subscription = await this.stripeService.createSubscription(request);

      // サブスクリプション情報の保存（実際の実装ではDBに保存）
      await this.saveSubscription(subscription);

      return subscription;
    } catch (error) {
      console.error('サブスクリプション作成エラー:', error);
      throw error;
    }
  }

  /**
   * サブスクリプションのキャンセル
   */
  async cancelSubscription(subscriptionId: string, atPeriodEnd: boolean = true): Promise<void> {
    try {
      // Stripeサブスクリプションのキャンセル
      await this.stripeService.cancelSubscription(subscriptionId, atPeriodEnd);

      // サブスクリプション状態の更新（実際の実装ではDBを更新）
      await this.updateSubscriptionStatus(subscriptionId, atPeriodEnd ? 'pending_cancel' : 'canceled');

      // キャンセル通知の送信
      await this.notifySubscriptionCancel(subscriptionId, atPeriodEnd);
    } catch (error) {
      console.error('サブスクリプションキャンセルエラー:', error);
      throw error;
    }
  }

  /**
   * 請求履歴の取得
   */
  async getBillingHistory(customerId: string, limit: number = 10): Promise<BillingHistory[]> {
    try {
      return await this.stripeService.getBillingHistory(customerId, limit);
    } catch (error) {
      console.error('請求履歴取得エラー:', error);
      throw error;
    }
  }

  /**
   * Webhookイベントの処理
   */
  async handleWebhookEvent(eventType: string, eventData: any): Promise<void> {
    try {
      switch (eventType) {
        case 'payment_intent.succeeded':
          await this.handlePaymentSuccess(eventData);
          break;
        case 'payment_intent.payment_failed':
          await this.handlePaymentFailure(eventData);
          break;
        case 'customer.subscription.created':
          await this.handleSubscriptionCreated(eventData);
          break;
        case 'customer.subscription.deleted':
          await this.handleSubscriptionDeleted(eventData);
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

  private validatePaymentRequest(request: PaymentRequest): void {
    if (!request.items || request.items.length === 0) {
      throw new Error('決済アイテムが指定されていません');
    }

    if (request.items.some(item => item.amount <= 0)) {
      throw new Error('無効な金額が指定されています');
    }

    if (!request.successUrl || !request.cancelUrl) {
      throw new Error('成功・キャンセルURLが指定されていません');
    }
  }

  private validateSubscriptionRequest(request: CreateSubscriptionRequest): void {
    if (!request.customerId) {
      throw new Error('顧客IDが指定されていません');
    }

    if (!request.priceId) {
      throw new Error('価格IDが指定されていません');
    }
  }

  private async logPaymentAttempt(request: PaymentRequest, response: PaymentResponse): Promise<void> {
    // 実際の実装では、決済ログをDBに保存
    console.log('決済ログ記録:', { request, response });
  }

  private async notifyPaymentStatusChange(paymentIntentId: string, status: string): Promise<void> {
    // 実際の実装では、WebSocketやメールで通知
    console.log('決済ステータス変更通知:', { paymentIntentId, status });
  }

  private async saveSubscription(subscription: Subscription): Promise<void> {
    // 実際の実装では、サブスクリプション情報をDBに保存
    console.log('サブスクリプション保存:', subscription);
  }

  private async updateSubscriptionStatus(subscriptionId: string, status: string): Promise<void> {
    // 実際の実装では、DBのサブスクリプション状態を更新
    console.log('サブスクリプション状態更新:', { subscriptionId, status });
  }

  private async notifySubscriptionCancel(subscriptionId: string, atPeriodEnd: boolean): Promise<void> {
    // 実際の実装では、キャンセル通知を送信
    console.log('サブスクリプションキャンセル通知:', { subscriptionId, atPeriodEnd });
  }

  private async handlePaymentSuccess(eventData: any): Promise<void> {
    console.log('決済成功処理:', eventData);
    // 実際の実装では、決済成功時の処理（アクセス権限付与など）
  }

  private async handlePaymentFailure(eventData: any): Promise<void> {
    console.log('決済失敗処理:', eventData);
    // 実際の実装では、決済失敗時の処理
  }

  private async handleSubscriptionCreated(eventData: any): Promise<void> {
    console.log('サブスクリプション作成処理:', eventData);
    // 実際の実装では、サブスクリプション作成時の処理
  }

  private async handleSubscriptionDeleted(eventData: any): Promise<void> {
    console.log('サブスクリプション削除処理:', eventData);
    // 実際の実装では、サブスクリプション削除時の処理
  }
}
