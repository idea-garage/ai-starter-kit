// Resendメール送信プラグイン型定義

// メール送信ステータス
export type EmailStatus = 'pending' | 'sent' | 'delivered' | 'bounced' | 'failed';

// メール優先度
export type EmailPriority = 'low' | 'normal' | 'high';

// メールタイプ
export type EmailType = 'text' | 'html' | 'template';

// メール受信者
export interface EmailRecipient {
  email: string;
  name?: string;
}

// メール添付ファイル
export interface EmailAttachment {
  filename: string;
  content: string | Buffer;
  contentType?: string;
  disposition?: 'attachment' | 'inline';
}

// メール送信リクエスト
export interface SendEmailRequest {
  to: EmailRecipient[];
  cc?: EmailRecipient[];
  bcc?: EmailRecipient[];
  subject: string;
  content: string;
  type: EmailType;
  priority?: EmailPriority;
  attachments?: EmailAttachment[];
  replyTo?: string;
  tags?: Record<string, string>;
  metadata?: Record<string, string>;
}

// メール送信レスポンス
export interface SendEmailResponse {
  id: string;
  status: EmailStatus;
  messageId?: string;
  error?: string;
  sentAt?: string;
}

// メールテンプレート
export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  content: string;
  variables: string[];
  createdAt: string;
  updatedAt: string;
}

// テンプレート送信リクエスト
export interface SendTemplateRequest {
  templateId: string;
  to: EmailRecipient[];
  cc?: EmailRecipient[];
  bcc?: EmailRecipient[];
  variables: Record<string, string>;
  priority?: EmailPriority;
  attachments?: EmailAttachment[];
  replyTo?: string;
  tags?: Record<string, string>;
}

// メール履歴
export interface EmailHistory {
  id: string;
  recipient: string;
  subject: string;
  status: EmailStatus;
  sentAt: string;
  deliveredAt?: string;
  bouncedAt?: string;
  errorMessage?: string;
  tags?: Record<string, string>;
}

// Resend設定
export interface ResendConfig {
  apiKey: string;
  fromEmail: string;
  replyTo?: string;
  baseUrl?: string;
}

// メール統計
export interface EmailStats {
  totalSent: number;
  delivered: number;
  bounced: number;
  failed: number;
  deliveryRate: number;
  bounceRate: number;
}

// バッチ送信リクエスト
export interface BatchSendRequest {
  emails: SendEmailRequest[];
  batchId?: string;
  delay?: number; // 送信間隔（ミリ秒）
}

// バッチ送信レスポンス
export interface BatchSendResponse {
  batchId: string;
  totalEmails: number;
  successful: number;
  failed: number;
  results: SendEmailResponse[];
}

// メール検証
export interface EmailValidation {
  email: string;
  isValid: boolean;
  isDisposable: boolean;
  isRole: boolean;
  domain: string;
  suggestions?: string[];
}
