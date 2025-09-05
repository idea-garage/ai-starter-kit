/**
 * Resend Email Handler カスタムコード
 * 開発環境に応じたロジックとテーブル名の動的変更
 */

// 環境設定型定義
export interface EnvironmentConfig {
  environment: 'development' | 'staging' | 'production';
  tablePrefix: string;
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
  const env = Deno.env.get('ENVIRONMENT') || 'development';
  
  switch (env) {
    case 'production':
      return {
        environment: 'production',
        tablePrefix: '',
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
    
    case 'staging':
      return {
        environment: 'staging',
        tablePrefix: 'staging_',
        emailSettings: {
          defaultFromName: 'Bananano Staging',
          defaultFromDomain: 'noreply@staging.bananano.com',
          defaultReplyTo: 'support@staging.bananano.com'
        },
        features: {
          enableEmailLogging: true,
          enableEmailStats: true,
          enableRetryMechanism: false,
          enableRateLimiting: false
        }
      };
    
    default: // development
      return {
        environment: 'development',
        tablePrefix: 'dev_',
        emailSettings: {
          defaultFromName: 'Bananano Dev',
          defaultFromDomain: 'noreply@dev.bananano.com',
          defaultReplyTo: 'support@dev.bananano.com'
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

// テーブル名を動的に生成
export function getTableName(baseName: string): string {
  const config = getEnvironmentConfig();
  return `${config.tablePrefix}${baseName}`;
}

// 環境に応じたメール設定を取得
export function getEmailSettings(userSettings: any, config: EnvironmentConfig) {
  return {
    fromName: userSettings?.email_from_name || config.emailSettings.defaultFromName,
    fromDomain: userSettings?.email_from_domain || config.emailSettings.defaultFromDomain,
    replyTo: userSettings?.email_reply_to || config.emailSettings.defaultReplyTo
  };
}

// 開発環境でのメール送信制御
export function shouldSendEmail(config: EnvironmentConfig): boolean {
  // 開発環境では実際のメール送信をスキップする場合がある
  if (config.environment === 'development') {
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
  if (config.environment !== 'production') {
    const envPrefix = `[${config.environment.toUpperCase()}] `;
    return {
      subject: `${envPrefix}${subject}`,
      html: `
        <div style="background-color: #f0f0f0; padding: 10px; margin-bottom: 20px; border-left: 4px solid #ff6b6b;">
          <strong>⚠️ テスト環境</strong><br>
          このメールは ${config.environment} 環境から送信されています。
        </div>
        ${html}
      `
    };
  }
  
  return { subject, html };
}

// レート制限チェック
export async function checkRateLimit(
  userId: string, 
  supabase: any, 
  config: EnvironmentConfig
): Promise<boolean> {
  if (!config.features.enableRateLimiting) {
    return true;
  }

  try {
    const tableName = getTableName('email_history');
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    
    const { count } = await supabase
      .from(tableName)
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .gte('created_at', oneHourAgo);

    // 1時間あたり最大10通まで
    return (count || 0) < 10;
  } catch (error) {
    console.error('レート制限チェックエラー:', error);
    return true; // エラー時は制限を緩和
  }
}

// メール送信前のカスタム処理
export async function beforeEmailSend(
  userId: string,
  emailData: any,
  supabase: any,
  config: EnvironmentConfig
): Promise<{ shouldSend: boolean; modifiedData?: any; error?: string }> {
  try {
    // レート制限チェック
    const canSend = await checkRateLimit(userId, supabase, config);
    if (!canSend) {
      return {
        shouldSend: false,
        error: 'レート制限に達しました。しばらく時間をおいてから再試行してください。'
      };
    }

    // 実際のメール送信が必要かチェック
    const shouldSend = shouldSendEmail(config);
    if (!shouldSend) {
      console.log('開発環境: メール送信をスキップ', emailData);
      return { shouldSend: false };
    }

    // メール内容の調整
    const adjustedContent = adjustEmailContent(
      emailData.subject,
      emailData.html,
      config
    );

    return {
      shouldSend: true,
      modifiedData: {
        ...emailData,
        subject: adjustedContent.subject,
        html: adjustedContent.html
      }
    };
  } catch (error) {
    console.error('メール送信前処理エラー:', error);
    return {
      shouldSend: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

// メール送信後のカスタム処理
export async function afterEmailSend(
  userId: string,
  emailData: any,
  result: { success: boolean; messageId?: string; error?: string },
  supabase: any,
  config: EnvironmentConfig
): Promise<void> {
  try {
    // メール履歴の記録（設定に応じて）
    if (config.features.enableEmailLogging) {
      await logEmailHistory(userId, emailData, result, supabase, config);
    }

    // 統計の更新（設定に応じて）
    if (config.features.enableEmailStats) {
      await updateEmailStats(userId, result.success, supabase, config);
    }

    // 開発環境での特別な処理
    if (config.environment === 'development') {
      console.log('開発環境: メール送信完了', {
        userId,
        subject: emailData.subject,
        recipient: emailData.to,
        success: result.success,
        messageId: result.messageId
      });
    }
  } catch (error) {
    console.error('メール送信後処理エラー:', error);
  }
}

// メール履歴の記録
async function logEmailHistory(
  userId: string,
  emailData: any,
  result: { success: boolean; messageId?: string; error?: string },
  supabase: any,
  config: EnvironmentConfig
): Promise<void> {
  try {
    const tableName = getTableName('email_history');
    
    await supabase
      .from(tableName)
      .insert({
        user_id: userId,
        resend_email_id: result.messageId || null,
        recipient_email: emailData.to,
        subject: emailData.subject,
        content: emailData.html,
        email_type: 'html',
        status: result.success ? 'sent' : 'failed',
        error_message: result.error || null,
        sent_at: result.success ? new Date().toISOString() : null,
        metadata: {
          environment: config.environment,
          from_name: emailData.fromName,
          from_domain: emailData.fromDomain,
          reply_to: emailData.replyTo
        }
      });
  } catch (error) {
    console.error('メール履歴記録エラー:', error);
  }
}

// メール統計の更新
async function updateEmailStats(
  userId: string,
  success: boolean,
  supabase: any,
  config: EnvironmentConfig
): Promise<void> {
  try {
    const tableName = getTableName('email_stats');
    const today = new Date().toISOString().split('T')[0];
    
    // 今日の統計を取得
    const { data: existingStats } = await supabase
      .from(tableName)
      .select('*')
      .eq('user_id', userId)
      .eq('date', today)
      .single();

    const stats = existingStats || {
      user_id: userId,
      date: today,
      total_sent: 0,
      delivered: 0,
      bounced: 0,
      failed: 0
    };

    // 統計を更新
    stats.total_sent += 1;
    if (success) {
      stats.delivered += 1;
    } else {
      stats.failed += 1;
    }

    // 配信率とバウンス率を計算
    stats.delivery_rate = stats.total_sent > 0 ? (stats.delivered / stats.total_sent) * 100 : 0;
    stats.bounce_rate = stats.total_sent > 0 ? (stats.bounced / stats.total_sent) * 100 : 0;

    await supabase
      .from(tableName)
      .upsert({
        ...stats,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'user_id,date'
      });
  } catch (error) {
    console.error('メール統計更新エラー:', error);
  }
}

// エラーハンドリングのカスタマイズ
export function handleEmailError(
  error: any,
  config: EnvironmentConfig
): { message: string; shouldRetry: boolean } {
  if (config.environment === 'development') {
    // 開発環境では詳細なエラー情報を提供
    return {
      message: `開発環境エラー: ${error instanceof Error ? error.message : String(error)}`,
      shouldRetry: false
    };
  }

  // 本番環境では一般的なエラーメッセージ
  if (error instanceof Error) {
    if (error.message.includes('rate limit')) {
      return {
        message: '送信制限に達しました。しばらく時間をおいてから再試行してください。',
        shouldRetry: true
      };
    }
    
    if (error.message.includes('invalid email')) {
      return {
        message: '無効なメールアドレスです。',
        shouldRetry: false
      };
    }
  }

  return {
    message: 'メール送信に失敗しました。しばらく時間をおいてから再試行してください。',
    shouldRetry: true
  };
}
