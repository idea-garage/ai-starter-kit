// Resendメール送信プラグインのエクスポート

export { ResendService } from './services/resend.service';
export { EmailService } from './services/email.service';
export { EmailForm } from './components/EmailForm';

// 型定義のエクスポート
export type {
  EmailStatus,
  EmailPriority,
  EmailType,
  EmailRecipient,
  EmailAttachment,
  SendEmailRequest,
  SendEmailResponse,
  EmailTemplate,
  SendTemplateRequest,
  EmailHistory,
  ResendConfig,
  EmailStats,
  BatchSendRequest,
  BatchSendResponse,
  EmailValidation
} from './types/email-types';

// プラグイン設定
export const pluginConfig = {
  name: 'resend-email',
  version: '1.0.0',
  description: 'Resendメール送信プラグイン',
  dependencies: ['base'],
  services: {
    resend: './services/resend.service.ts',
    email: './services/email.service.ts'
  },
  components: {
    ui: ['EmailForm'],
    common: ['EmailStatus', 'EmailPreview']
  }
};
