/**
 * Resend Webhook カスタムコード
 * ユーザーが自由にカスタマイズできる部分
 */

// Resend Webhook イベント型定義
export interface ResendWebhookEvent {
  type: string;
  created_at: string;
  data: {
    id: string;
    from: string;
    to: string[];
    subject: string;
    html: string;
    text: string;
    created_at: string;
    last_event?: string;
  };
}

// カスタムイベントハンドラー型定義
export interface CustomEventHandler {
  (event: ResendWebhookEvent, supabase: any): Promise<void>;
}

// デフォルトのカスタムイベントハンドラー（空実装）
export const customEventHandlers: Record<string, CustomEventHandler> = {
  // メール送信成功時のカスタム処理
  'email.sent': async (event: ResendWebhookEvent, supabase: any) => {
    console.log('Email sent - Custom handler:', event.data.id);
    // ここにユーザー独自の処理を記述
    // 例: 送信ログ記録、通知送信、統計更新など
  },

  // メール配信成功時のカスタム処理
  'email.delivered': async (event: ResendWebhookEvent, supabase: any) => {
    console.log('Email delivered - Custom handler:', event.data.id);
    // ここにユーザー独自の処理を記述
    // 例: 配信確認、フォローアップメール送信など
  },

  // メールバウンス時のカスタム処理
  'email.bounced': async (event: ResendWebhookEvent, supabase: any) => {
    console.log('Email bounced - Custom handler:', event.data.id);
    // ここにユーザー独自の処理を記述
    // 例: バウンス処理、メールアドレス無効化、通知送信など
  },

  // メール苦情時のカスタム処理
  'email.complained': async (event: ResendWebhookEvent, supabase: any) => {
    console.log('Email complained - Custom handler:', event.data.id);
    // ここにユーザー独自の処理を記述
    // 例: 苦情処理、送信停止、リスト管理など
  },

  // メール開封時のカスタム処理
  'email.opened': async (event: ResendWebhookEvent, supabase: any) => {
    console.log('Email opened - Custom handler:', event.data.id);
    // ここにユーザー独自の処理を記述
    // 例: 開封追跡、エンゲージメント分析など
  },

  // メールリンククリック時のカスタム処理
  'email.clicked': async (event: ResendWebhookEvent, supabase: any) => {
    console.log('Email clicked - Custom handler:', event.data.id);
    // ここにユーザー独自の処理を記述
    // 例: クリック追跡、コンバージョン分析など
  },

  // メール送信失敗時のカスタム処理
  'email.failed': async (event: ResendWebhookEvent, supabase: any) => {
    console.log('Email failed - Custom handler:', event.data.id);
    // ここにユーザー独自の処理を記述
    // 例: 失敗処理、再送信、エラー通知など
  },

  // メール配信遅延時のカスタム処理
  'email.delayed': async (event: ResendWebhookEvent, supabase: any) => {
    console.log('Email delayed - Custom handler:', event.data.id);
    // ここにユーザー独自の処理を記述
    // 例: 遅延通知、再試行スケジューリングなど
  }
};

/**
 * カスタムイベントハンドラーの実行
 * @param eventType イベントタイプ
 * @param event Resend Webhookイベントオブジェクト
 * @param supabase Supabaseクライアント
 */
export async function executeCustomHandler(
  eventType: string,
  event: ResendWebhookEvent,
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
