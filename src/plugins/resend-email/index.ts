/**
 * Resendメールプラグイン
 * メール送信機能を提供
 */

export { EmailService } from './services/email.service.ts';

export { ContactForm } from './components/EmailForm.tsx';

export type {
  EmailRequest,
  EmailResponse,
  NotificationRecord,
  EmailTemplate
} from './types.ts';