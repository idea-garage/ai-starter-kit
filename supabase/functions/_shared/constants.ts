/**
 * 共通定数定義
 */

// 環境タイプ
export type Environment = 'production' | 'test';

// 共通メール設定
export const EMAIL_DEFAULTS = {
  FROM_NAME: 'Bananano',
  FROM_DOMAIN: 'noreply@bananano.com',
  REPLY_TO: 'support@bananano.com',
};

// Emailレートリミット設定
export const EMAIL_RATE_LIMIT = {
  PRODUCTION: {
    MAX_REQUESTS: 100,
    WINDOW_MS: 60 * 60 * 1000, // 1時間
  },
  TEST: {
    MAX_REQUESTS: 1000,
    WINDOW_MS: 60 * 60 * 1000, // 1時間
  }
};

// Emailリトライ設定
export const EMAIL_RETRY = {
  MAX_RETRIES: 3,
  BASE_DELAY_MS: 60 * 1000, // 1分
};


// ステータス定義
export const NOTIFICATION_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SENT: 'sent',
  FAILED: 'failed',
  RETRY: 'retry',
  DELIVERED: 'delivered',
  BOUNCED: 'bounced'
} as const;

export const EMAIL_TYPE = {
  TEXT: 'text',
  HTML: 'html',
  TEMPLATE: 'template'
} as const;

