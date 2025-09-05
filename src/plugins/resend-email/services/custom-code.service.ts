/**
 * Resendメール送信プラグイン - カスタムコード管理サービス
 * エッジファンクションのカスタムコードを管理
 */

// カスタムコードの型定義
export interface CustomCodeConfig {
  eventType: string;
  code: string;
  enabled: boolean;
  lastModified: string;
}

// カスタムコード管理サービス
export class CustomCodeService {
  private customCodes: Map<string, CustomCodeConfig> = new Map();

  constructor() {
    this.loadDefaultCustomCodes();
  }

  /**
   * デフォルトのカスタムコードを読み込み
   */
  private loadDefaultCustomCodes(): void {
    const defaultCodes: CustomCodeConfig[] = [
      {
        eventType: 'email.sent',
        code: `
// メール送信成功時のカスタム処理
async function handleEmailSent(event, supabase) {
  console.log('Email sent:', event.data.id);
  
  // 例: 送信ログを記録
  await supabase
    .from('email_logs')
    .insert({
      email_id: event.data.id,
      recipient: event.data.to[0],
      subject: event.data.subject,
      status: 'sent',
      sent_at: new Date().toISOString()
    });
  
  // 例: 送信統計を更新
  await updateEmailStats(event.data.to[0], 'sent');
}`,
        enabled: true,
        lastModified: new Date().toISOString()
      },
      {
        eventType: 'email.delivered',
        code: `
// メール配信成功時のカスタム処理
async function handleEmailDelivered(event, supabase) {
  console.log('Email delivered:', event.data.id);
  
  // 例: 配信確認ログを記録
  await supabase
    .from('email_logs')
    .update({
      status: 'delivered',
      delivered_at: new Date().toISOString()
    })
    .eq('email_id', event.data.id);
  
  // 例: 配信統計を更新
  await updateEmailStats(event.data.to[0], 'delivered');
}`,
        enabled: true,
        lastModified: new Date().toISOString()
      },
      {
        eventType: 'email.bounced',
        code: `
// メールバウンス時のカスタム処理
async function handleEmailBounced(event, supabase) {
  console.log('Email bounced:', event.data.id);
  
  // 例: バウンスログを記録
  await supabase
    .from('email_logs')
    .update({
      status: 'bounced',
      bounced_at: new Date().toISOString()
    })
    .eq('email_id', event.data.id);
  
  // 例: 無効なメールアドレスをマーク
  await supabase
    .from('user_profiles')
    .update({ email_valid: false })
    .eq('email', event.data.to[0]);
  
  // 例: 管理者に通知
  await notifyAdmin('Email bounced', event.data.to[0]);
}`,
        enabled: true,
        lastModified: new Date().toISOString()
      }
    ];

    defaultCodes.forEach(config => {
      this.customCodes.set(config.eventType, config);
    });
  }

  /**
   * カスタムコードの取得
   */
  getCustomCode(eventType: string): CustomCodeConfig | null {
    return this.customCodes.get(eventType) || null;
  }

  /**
   * カスタムコードの設定
   */
  setCustomCode(eventType: string, code: string, enabled: boolean = true): void {
    const config: CustomCodeConfig = {
      eventType,
      code,
      enabled,
      lastModified: new Date().toISOString()
    };
    this.customCodes.set(eventType, config);
  }

  /**
   * カスタムコードの削除
   */
  removeCustomCode(eventType: string): void {
    this.customCodes.delete(eventType);
  }

  /**
   * 有効なカスタムコードの一覧取得
   */
  getEnabledCustomCodes(): CustomCodeConfig[] {
    return Array.from(this.customCodes.values()).filter(config => config.enabled);
  }

  /**
   * 全カスタムコードの一覧取得
   */
  getAllCustomCodes(): CustomCodeConfig[] {
    return Array.from(this.customCodes.values());
  }

  /**
   * カスタムコードの有効/無効切り替え
   */
  toggleCustomCode(eventType: string): boolean {
    const config = this.customCodes.get(eventType);
    if (config) {
      config.enabled = !config.enabled;
      config.lastModified = new Date().toISOString();
      return config.enabled;
    }
    return false;
  }

  /**
   * カスタムコードの検証
   */
  validateCustomCode(code: string): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    try {
      // 基本的な構文チェック
      new Function(code);
      
      // 必要な関数の存在チェック
      if (!code.includes('async function')) {
        errors.push('カスタムコードには async function を含める必要があります');
      }

      if (!code.includes('event') || !code.includes('supabase')) {
        errors.push('カスタムコードには event と supabase パラメータを含める必要があります');
      }

    } catch (error) {
      errors.push(`構文エラー: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * カスタムコードのエクスポート
   */
  exportCustomCodes(): string {
    return JSON.stringify(Array.from(this.customCodes.values()), null, 2);
  }

  /**
   * カスタムコードのインポート
   */
  importCustomCodes(jsonData: string): { success: boolean; errors: string[] } {
    try {
      const codes: CustomCodeConfig[] = JSON.parse(jsonData);
      const errors: string[] = [];

      codes.forEach(config => {
        const validation = this.validateCustomCode(config.code);
        if (validation.isValid) {
          this.customCodes.set(config.eventType, config);
        } else {
          errors.push(`${config.eventType}: ${validation.errors.join(', ')}`);
        }
      });

      return {
        success: errors.length === 0,
        errors
      };
    } catch (error) {
      return {
        success: false,
        errors: [`JSON解析エラー: ${error instanceof Error ? error.message : 'Unknown error'}`]
      };
    }
  }
}
