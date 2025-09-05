/**
 * Resend Email Handler 設定ファイル
 * 環境管理とメール設定
 */

// 環境タイプ
export type Environment = 'production' | 'test';

// 環境設定型定義
export interface EnvironmentConfig {
  environment: Environment;
  emailSettings: {
    defaultFromName: string;
    defaultFromDomain: string;
    defaultReplyTo: string;
  };
  features: {
    enableEmailLogging: boolean;
    enableEmailStats: boolean;
    enableRetryMechanism: boolean;
    enableRateLimiting: boolean;
  };
}

// 環境設定を取得
export function getEnvironmentConfig(): EnvironmentConfig {
  const env = Deno.env.get('ENVIRONMENT') || 'test';
  
  switch (env) {
    case 'production':
      return {
        environment: 'production',
        emailSettings: {
          defaultFromName: 'Bananano',
          defaultFromDomain: 'noreply@bananano.com',
          defaultReplyTo: 'support@bananano.com'
        },
        features: {
          enableEmailLogging: true,
          enableEmailStats: true,
          enableRetryMechanism: true,
          enableRateLimiting: true
        }
      };
    
    default: // test
      return {
        environment: 'test',
        emailSettings: {
          defaultFromName: 'Bananano Test',
          defaultFromDomain: 'noreply@test.bananano.com',
          defaultReplyTo: 'support@test.bananano.com'
        },
        features: {
          enableEmailLogging: false,
          enableEmailStats: false,
          enableRetryMechanism: false,
          enableRateLimiting: false
        }
      };
  }
}

// 環境に応じたメール設定を取得
export function getEmailSettings(userSettings: any, config: EnvironmentConfig) {
  return {
    fromName: userSettings?.email_from_name || config.emailSettings.defaultFromName,
    fromDomain: userSettings?.email_from_domain || config.emailSettings.defaultFromDomain,
    replyTo: userSettings?.email_reply_to || config.emailSettings.defaultReplyTo
  };
}

// テスト環境でのメール送信制御
export function shouldSendEmail(config: EnvironmentConfig): boolean {
  // テスト環境では実際のメール送信をスキップする場合がある
  if (config.environment === 'test') {
    const skipEmail = Deno.env.get('SKIP_EMAIL_SENDING') === 'true';
    return !skipEmail;
  }
  return true;
}

// 環境に応じたメール内容の調整
export function adjustEmailContent(
  subject: string, 
  html: string, 
  config: EnvironmentConfig
): { subject: string; html: string } {
  if (config.environment === 'test') {
    return {
      subject: `[TEST] ${subject}`,
      html: `
        <div style="background-color: #fff3cd; padding: 10px; margin-bottom: 20px; border-left: 4px solid #ffc107;">
          <strong>⚠️ テスト環境</strong><br>
          このメールはテスト環境から送信されています。
        </div>
        ${html}
      `
    };
  }
  
  return { subject, html };
}
