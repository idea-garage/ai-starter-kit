import { ResendService } from './resend.service';
import { SendEmailRequest, SendEmailResponse, EmailTemplate, SendTemplateRequest, EmailHistory, EmailStats, BatchSendRequest, BatchSendResponse, ResendConfig } from '../types/email-types';

/**
 * メール送信サービス
 * メール送信関連のビジネスロジックを管理
 */
export class EmailService {
  private resendService: ResendService;
  private templates: Map<string, EmailTemplate> = new Map();

  constructor(config: ResendConfig) {
    this.resendService = new ResendService(config);
    this.loadTemplates();
  }

  /**
   * メールの送信
   */
  async sendEmail(request: SendEmailRequest): Promise<SendEmailResponse> {
    try {
      // バリデーション
      this.validateEmailRequest(request);

      // メールアドレスの検証
      await this.validateRecipients(request.to);

      // Resendサービスでメール送信
      const response = await this.resendService.sendEmail(request);

      // 送信ログの記録
      await this.logEmailSent(request, response);

      return response;
    } catch (error) {
      console.error('メール送信エラー:', error);
      throw error;
    }
  }

  /**
   * テンプレートメールの送信
   */
  async sendTemplateEmail(request: SendTemplateRequest): Promise<SendEmailResponse> {
    try {
      // テンプレートの取得
      const template = this.templates.get(request.templateId);
      if (!template) {
        throw new Error(`テンプレート ${request.templateId} が見つかりません`);
      }

      // テンプレート変数の置換
      const subject = this.replaceVariables(template.subject, request.variables);
      const content = this.replaceVariables(template.content, request.variables);

      // メール送信リクエストの作成
      const emailRequest: SendEmailRequest = {
        to: request.to,
        cc: request.cc,
        bcc: request.bcc,
        subject,
        content,
        type: 'html',
        priority: request.priority,
        attachments: request.attachments,
        replyTo: request.replyTo,
        tags: { ...request.tags, template: request.templateId }
      };

      return await this.sendEmail(emailRequest);
    } catch (error) {
      console.error('テンプレートメール送信エラー:', error);
      throw error;
    }
  }

  /**
   * バッチメール送信
   */
  async sendBatchEmails(request: BatchSendRequest): Promise<BatchSendResponse> {
    try {
      // バリデーション
      this.validateBatchRequest(request);

      // Resendサービスでバッチ送信
      const response = await this.resendService.sendBatchEmails(request);

      // バッチ送信ログの記録
      await this.logBatchSent(request, response);

      return response;
    } catch (error) {
      console.error('バッチメール送信エラー:', error);
      throw error;
    }
  }

  /**
   * メール履歴の取得
   */
  async getEmailHistory(limit: number = 50, offset: number = 0): Promise<EmailHistory[]> {
    try {
      return await this.resendService.getEmailHistory(limit, offset);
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
      return await this.resendService.getEmailStats(startDate, endDate);
    } catch (error) {
      console.error('メール統計取得エラー:', error);
      throw error;
    }
  }

  /**
   * テンプレートの作成
   */
  async createTemplate(template: Omit<EmailTemplate, 'id' | 'createdAt' | 'updatedAt'>): Promise<EmailTemplate> {
    try {
      const newTemplate: EmailTemplate = {
        ...template,
        id: `template_${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      this.templates.set(newTemplate.id, newTemplate);
      await this.saveTemplate(newTemplate);

      return newTemplate;
    } catch (error) {
      console.error('テンプレート作成エラー:', error);
      throw error;
    }
  }

  /**
   * テンプレートの取得
   */
  async getTemplate(templateId: string): Promise<EmailTemplate | null> {
    return this.templates.get(templateId) || null;
  }

  /**
   * テンプレート一覧の取得
   */
  async getTemplates(): Promise<EmailTemplate[]> {
    return Array.from(this.templates.values());
  }

  /**
   * テンプレートの更新
   */
  async updateTemplate(templateId: string, updates: Partial<EmailTemplate>): Promise<EmailTemplate> {
    try {
      const template = this.templates.get(templateId);
      if (!template) {
        throw new Error(`テンプレート ${templateId} が見つかりません`);
      }

      const updatedTemplate: EmailTemplate = {
        ...template,
        ...updates,
        updatedAt: new Date().toISOString()
      };

      this.templates.set(templateId, updatedTemplate);
      await this.saveTemplate(updatedTemplate);

      return updatedTemplate;
    } catch (error) {
      console.error('テンプレート更新エラー:', error);
      throw error;
    }
  }

  /**
   * テンプレートの削除
   */
  async deleteTemplate(templateId: string): Promise<void> {
    try {
      if (!this.templates.has(templateId)) {
        throw new Error(`テンプレート ${templateId} が見つかりません`);
      }

      this.templates.delete(templateId);
      await this.removeTemplate(templateId);
    } catch (error) {
      console.error('テンプレート削除エラー:', error);
      throw error;
    }
  }

  // プライベートメソッド

  private validateEmailRequest(request: SendEmailRequest): void {
    if (!request.to || request.to.length === 0) {
      throw new Error('送信先が指定されていません');
    }

    if (!request.subject || request.subject.trim() === '') {
      throw new Error('件名が指定されていません');
    }

    if (!request.content || request.content.trim() === '') {
      throw new Error('本文が指定されていません');
    }

    // メールアドレスの形式チェック
    for (const recipient of request.to) {
      if (!this.isValidEmail(recipient.email)) {
        throw new Error(`無効なメールアドレス: ${recipient.email}`);
      }
    }
  }

  private validateBatchRequest(request: BatchSendRequest): void {
    if (!request.emails || request.emails.length === 0) {
      throw new Error('送信メールが指定されていません');
    }

    if (request.emails.length > 1000) {
      throw new Error('バッチ送信は1000件までです');
    }
  }

  private async validateRecipients(recipients: any[]): Promise<void> {
    for (const recipient of recipients) {
      const validation = await this.resendService.validateEmail(recipient.email);
      if (!validation.isValid) {
        throw new Error(`無効なメールアドレス: ${recipient.email}`);
      }
    }
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private replaceVariables(text: string, variables: Record<string, string>): string {
    let result = text;
    for (const [key, value] of Object.entries(variables)) {
      const placeholder = `{{${key}}}`;
      result = result.replace(new RegExp(placeholder, 'g'), value);
    }
    return result;
  }

  private async loadTemplates(): Promise<void> {
    // 実際の実装では、DBからテンプレートを読み込み
    const defaultTemplates: EmailTemplate[] = [
      {
        id: 'welcome',
        name: 'ウェルカムメール',
        subject: '{{name}}さん、ようこそ！',
        content: '<h1>ようこそ、{{name}}さん！</h1><p>ご登録ありがとうございます。</p>',
        variables: ['name'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'password_reset',
        name: 'パスワードリセット',
        subject: 'パスワードリセットのご案内',
        content: '<h1>パスワードリセット</h1><p>リセットリンク: {{resetLink}}</p>',
        variables: ['resetLink'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    defaultTemplates.forEach(template => {
      this.templates.set(template.id, template);
    });
  }

  private async saveTemplate(template: EmailTemplate): Promise<void> {
    // 実際の実装では、DBにテンプレートを保存
    console.log('テンプレート保存:', template);
  }

  private async removeTemplate(templateId: string): Promise<void> {
    // 実際の実装では、DBからテンプレートを削除
    console.log('テンプレート削除:', templateId);
  }

  private async logEmailSent(request: SendEmailRequest, response: SendEmailResponse): Promise<void> {
    // 実際の実装では、メール送信ログをDBに保存
    console.log('メール送信ログ:', { request, response });
  }

  private async logBatchSent(request: BatchSendRequest, response: BatchSendResponse): Promise<void> {
    // 実際の実装では、バッチ送信ログをDBに保存
    console.log('バッチ送信ログ:', { request, response });
  }
}
