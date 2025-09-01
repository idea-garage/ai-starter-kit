// ベースプラグイン設定
export const baseConfig = {
  // テーマ設定
  theme: {
    colors: {
      primary: '#3b82f6',
      secondary: '#6b7280',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
    },
  },
  
  // 共通設定
  common: {
    // Tailwindクラス名の定数
    button: {
      primary: 'bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded',
      secondary: 'bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded',
      outline: 'border border-blue-500 text-blue-500 hover:bg-blue-50 px-4 py-2 rounded',
    },
    card: 'bg-white border border-gray-200 rounded-lg shadow-sm p-6',
    input: 'border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
  },
};

export default baseConfig;
