/**
 * アプリケーション設定
 * カスタマイズ可能な設定値を定義
 */
export const APP_CONFIG = {
  // アプリケーション名
  NAME: 'Bananano',
  
  // アプリケーションの説明
  DESCRIPTION: 'アイデアをAIで美しいビジュアルアートに変換',
  
  // アプリケーションのバージョン
  VERSION: '1.0.0',
  
  // ファイル名のプレフィックス
  FILE_PREFIX: 'bananano',
  
  // ダウンロード時のファイル名形式
  DOWNLOAD_FILENAME_FORMAT: (id: string, timestamp: number) => 
    `${APP_CONFIG.FILE_PREFIX}-${id}-${timestamp}.png`,
  
  // 生成時のファイル名形式
  GENERATED_FILENAME_FORMAT: (timestamp: number) => 
    `generated-${timestamp}.png`,
} as const;

/**
 * アプリ名を取得
 */
export const getAppName = (): string => {
  return APP_CONFIG.NAME;
};

/**
 * アプリの説明を取得
 */
export const getAppDescription = (): string => {
  return APP_CONFIG.DESCRIPTION;
};

/**
 * ダウンロード用ファイル名を生成
 */
export const generateDownloadFilename = (id: string, timestamp: number): string => {
  return APP_CONFIG.DOWNLOAD_FILENAME_FORMAT(id, timestamp);
};

/**
 * 生成用ファイル名を生成
 */
export const generateFilename = (timestamp: number): string => {
  return APP_CONFIG.GENERATED_FILENAME_FORMAT(timestamp);
};
