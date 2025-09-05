/**
 * Resendメールプラグインの型定義
 */

// メール送信リクエスト
export interface EmailRequest {
  userId: string;
  to?: string;
  subject: string;
  html: string;
  text?: string;
  tags?: Record<string, string>;
}

// メール送信レスポンス
export interface EmailResponse {
  success: boolean;
  messageId?: string;
  queueId?: string;
  message?: string;
  error?: string;
}

// 通知レコード
export interface NotificationRecord {
  id: string;
  to_user_id: string;
  subject: string;
  html_body: string;
  is_sent: boolean | null;
  sent_at: string | null;
  to_admin: boolean;
  scheduled_send_time: string | null;
  created_at: string | null;
  updated_at: string | null;
}


// メールテンプレート
export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  html: string;
  text?: string;
  variables: string[];
  createdAt: string;
  updatedAt: string;
}
