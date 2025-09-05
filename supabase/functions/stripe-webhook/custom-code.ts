/**
 * Stripe Webhook カスタムコード
 * ユーザーが自由にカスタマイズできる部分
 */

import { Stripe } from 'stripe';

// カスタムイベントハンドラー型定義
export interface CustomEventHandler {
  (event: Stripe.Event, supabase: any): Promise<void>;
}

// デフォルトのカスタムイベントハンドラー（空実装）
export const customEventHandlers: Record<string, CustomEventHandler> = {
  // 決済成功時のカスタム処理
  'payment_intent.succeeded': async (event: Stripe.Event, supabase: any) => {
    console.log('Payment succeeded - Custom handler:', event.id);
    // ここにユーザー独自の処理を記述
    // 例: アクセス権限付与、メール送信、ポイント付与など
  },

  // 決済失敗時のカスタム処理
  'payment_intent.payment_failed': async (event: Stripe.Event, supabase: any) => {
    console.log('Payment failed - Custom handler:', event.id);
    // ここにユーザー独自の処理を記述
    // 例: 失敗通知、再試行ロジックなど
  },

  // サブスクリプション作成時のカスタム処理
  'customer.subscription.created': async (event: Stripe.Event, supabase: any) => {
    console.log('Subscription created - Custom handler:', event.id);
    // ここにユーザー独自の処理を記述
    // 例: プレミアム機能有効化、ウェルカムメール送信など
  },

  // サブスクリプション更新時のカスタム処理
  'customer.subscription.updated': async (event: Stripe.Event, supabase: any) => {
    console.log('Subscription updated - Custom handler:', event.id);
    // ここにユーザー独自の処理を記述
    // 例: プラン変更処理、機能制限調整など
  },

  // サブスクリプション削除時のカスタム処理
  'customer.subscription.deleted': async (event: Stripe.Event, supabase: any) => {
    console.log('Subscription deleted - Custom handler:', event.id);
    // ここにユーザー独自の処理を記述
    // 例: プレミアム機能無効化、データ移行など
  },

  // 顧客作成時のカスタム処理
  'customer.created': async (event: Stripe.Event, supabase: any) => {
    console.log('Customer created - Custom handler:', event.id);
    // ここにユーザー独自の処理を記述
    // 例: 顧客情報同期、初期設定など
  },

  // 請求書作成時のカスタム処理
  'invoice.created': async (event: Stripe.Event, supabase: any) => {
    console.log('Invoice created - Custom handler:', event.id);
    // ここにユーザー独自の処理を記述
    // 例: 請求書通知、会計システム連携など
  },

  // 請求書支払い成功時のカスタム処理
  'invoice.payment_succeeded': async (event: Stripe.Event, supabase: any) => {
    console.log('Invoice payment succeeded - Custom handler:', event.id);
    // ここにユーザー独自の処理を記述
    // 例: 支払い確認、サービス延長など
  },

  // 請求書支払い失敗時のカスタム処理
  'invoice.payment_failed': async (event: Stripe.Event, supabase: any) => {
    console.log('Invoice payment failed - Custom handler:', event.id);
    // ここにユーザー独自の処理を記述
    // 例: 支払い失敗通知、サービス停止など
  }
};

/**
 * カスタムイベントハンドラーの実行
 * @param eventType イベントタイプ
 * @param event Stripeイベントオブジェクト
 * @param supabase Supabaseクライアント
 */
export async function executeCustomHandler(
  eventType: string,
  event: Stripe.Event,
  supabase: any
): Promise<void> {
  const handler = customEventHandlers[eventType];
  if (handler) {
    try {
      await handler(event, supabase);
    } catch (error) {
      console.error(`Custom handler error for ${eventType}:`, error);
      // カスタムハンドラーのエラーはログに記録するが、メイン処理は継続
    }
  }
}

/**
 * カスタムイベントハンドラーの追加
 * @param eventType イベントタイプ
 * @param handler ハンドラー関数
 */
export function addCustomHandler(eventType: string, handler: CustomEventHandler): void {
  customEventHandlers[eventType] = handler;
}

/**
 * カスタムイベントハンドラーの削除
 * @param eventType イベントタイプ
 */
export function removeCustomHandler(eventType: string): void {
  delete customEventHandlers[eventType];
}
