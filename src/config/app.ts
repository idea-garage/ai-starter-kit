/**
 * アプリケーション設定
 * カスタマイズ可能な設定値を定義
 */
export const APP_CONFIG = {
  // デモモード設定
  DEMO_MODE: {
    ENABLED: true, // デモモードの有効/無効
    DEFAULT_ROUTE: '/demo', // デモモードのデフォルトルート
    SHOW_DEMO_BANNER: true, // デモバナーの表示/非表示
    DEMO_BANNER_TEXT: 'デモモード - 実際のAPIは使用されません'
  },
  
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
  
  // AIモデル設定
  AI_MODELS: {
    GEMINI_IMAGE: 'gemini-2.5-flash-image-preview',
    GEMINI_TEXT: 'gemini-2.5-flash-lite',
  },
  
  // 公開ギャラリー設定
  PUBLIC_GALLERY: {
    SHOW_MOCK_DATA: true, // モックデータの表示/非表示を切り替え
    MOCK_SECTION_TITLE: 'サンプル作品', // モックセクションのタイトル
    USER_SECTION_TITLE: 'コミュニティ作品', // ユーザー作品セクションのタイトル
    USE_MOCK_AS_USER_DATA: false // デバッグ用: モックデータをユーザーデータとして表示
  },
  
  // レスポンシブ設定
  RESPONSIVE: {
    MOBILE_BREAKPOINT: 768, // モバイル判定の画面幅（px）
    TABLET_BREAKPOINT: 1024, // タブレット判定の画面幅（px）
    DESKTOP_BREAKPOINT: 1280, // デスクトップ判定の画面幅（px）
  },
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

/**
 * AIモデル名を取得
 */
export const getGeminiImageModel = (): string => {
  return APP_CONFIG.AI_MODELS.GEMINI_IMAGE;
};

export const getGeminiTextModel = (): string => {
  return APP_CONFIG.AI_MODELS.GEMINI_TEXT;
};

/**
 * デモモード設定を取得
 */
export const getDemoModeConfig = () => {
  return APP_CONFIG.DEMO_MODE;
};

/**
 * デモモードが有効かどうかを確認
 */
export const isDemoModeEnabled = (): boolean => {
  return APP_CONFIG.DEMO_MODE.ENABLED;
};

/**
 * 公開ギャラリー設定を取得
 */
export const getPublicGalleryConfig = () => {
  return APP_CONFIG.PUBLIC_GALLERY;
};

/**
 * レスポンシブ設定を取得
 */
export const getResponsiveConfig = () => {
  return APP_CONFIG.RESPONSIVE;
};

/**
 * モバイルブレークポイントを取得
 */
export const getMobileBreakpoint = (): number => {
  return APP_CONFIG.RESPONSIVE.MOBILE_BREAKPOINT;
};
