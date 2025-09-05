/**
 * テーマ一覧
 * 各テーマファイルを統合してエクスポート
 */

export { mysticalTheme } from './mystical';
export { modernTheme } from './modern';
export { naturalTheme } from './natural';
export { warmTheme } from './warm';
export { minimalTheme } from './minimal';

// テーママップ
export const themes = {
  mystical: () => import('./mystical').then(m => m.mysticalTheme),
  modern: () => import('./modern').then(m => m.modernTheme),
  natural: () => import('./natural').then(m => m.naturalTheme),
  warm: () => import('./warm').then(m => m.warmTheme),
  minimal: () => import('./minimal').then(m => m.minimalTheme),
} as const;
