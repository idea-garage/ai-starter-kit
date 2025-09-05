/**
 * データベース設定
 * プラグイン固有のテーブル名、バケット名を定義
 */
export const DATABASE_CONFIG = {
  // テーブル名
  TABLES: {
    IMAGE_GENERATIONS: 'fb_image_generations',
  },
  
  // ストレージバケット名
  BUCKETS: {
    IMAGE_GENERATION: 'fb-image-generation',
  },
  
  // インデックス名のプレフィックス
  INDEX_PREFIX: 'idx_fb_',
  
  // ポリシー名のプレフィックス
  POLICY_PREFIX: 'fb_',
} as const;

/**
 * テーブル名を取得
 */
export const getTableName = (table: keyof typeof DATABASE_CONFIG.TABLES): string => {
  return DATABASE_CONFIG.TABLES[table];
};

/**
 * バケット名を取得
 */
export const getBucketName = (bucket: keyof typeof DATABASE_CONFIG.BUCKETS): string => {
  return DATABASE_CONFIG.BUCKETS[bucket];
};

/**
 * インデックス名を生成
 */
export const getIndexName = (table: string, columns: string): string => {
  return `${DATABASE_CONFIG.INDEX_PREFIX}${table}_${columns}`;
};

/**
 * ポリシー名を生成
 */
export const getPolicyName = (action: string, table: string): string => {
  return `${action}_${DATABASE_CONFIG.POLICY_PREFIX}${table}`;
};
