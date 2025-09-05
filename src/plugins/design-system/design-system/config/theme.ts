/**
 * テーマ設定ファイル
 * current のキーを変更するだけで簡単にテーマを変更できます
 */

export const THEME_CONFIG = {
  // デフォルトテーマ: mystical
  // 変更方法: 'mystical' → 'modern' などに変更
  current: 'mystical' as const, // 'AI/テクノロジー感（紫系）',
  // current: 'modern' as const, // 'モダン（青系）',
  // current: 'natural' as const, // 'ナチュラル（緑系）',
  // current: 'warm' as const, // 'ウォーム（オレンジ系）',
  // current: 'minimal' as const, // 'ミニマル（グレー系）',
  
  // ライト・ダークモード設定
  // 'light' | 'dark' | 'auto'
   colorScheme: 'light' as const, 
  //colorScheme: 'dark' as const,
  // colorScheme: 'auto' as const,
  
  // 利用可能なテーマ一覧
  themes: {
    mystical: 'AI/テクノロジー感（紫系）',
    modern: 'モダン（青系）',
    natural: 'ナチュラル（緑系）',
    warm: 'ウォーム（オレンジ系）',
    minimal: 'ミニマル（グレー系）',
  },
} as const;

// テーマ変更例:
// current: 'modern'    ← 青系に変更
// current: 'natural'  ← 緑系に変更
// current: 'warm'     ← オレンジ系に変更
// current: 'minimal'  ← グレー系に変更
