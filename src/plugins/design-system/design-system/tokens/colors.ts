/**
 * カラーパレット定義
 * 1テーマ1ファイルから選択したカラーパレットを使用
 * 
 * テーマ変更方法:
 * 1. このファイルで直接テーマを選択
 * 2. または、config/theme.ts の current を変更
 */

import { mysticalTheme, modernTheme, naturalTheme, warmTheme, minimalTheme } from './themes';
import { THEME_CONFIG } from '../config/theme';

// 共通カラー（全テーマで使用）
const secondaryColors = {
  50: 'hsl(240, 15%, 95%)',
  100: 'hsl(240, 15%, 90%)',
  200: 'hsl(240, 15%, 80%)',
  300: 'hsl(240, 15%, 70%)',
  400: 'hsl(240, 15%, 60%)',
  500: 'hsl(240, 15%, 50%)', // ベース
  600: 'hsl(240, 15%, 40%)',
  700: 'hsl(240, 15%, 30%)',
  800: 'hsl(240, 15%, 20%)',
  900: 'hsl(240, 15%, 10%)',
} as const;

const semanticColors = {
  success: {
    50: 'hsl(120, 100%, 95%)',
    500: 'hsl(120, 100%, 50%)',
    900: 'hsl(120, 100%, 10%)',
  },
  warning: {
    50: 'hsl(45, 100%, 95%)',
    500: 'hsl(45, 100%, 50%)',
    900: 'hsl(45, 100%, 10%)',
  },
  error: {
    50: 'hsl(0, 100%, 95%)',
    500: 'hsl(0, 100%, 50%)',
    900: 'hsl(0, 100%, 10%)',
  },
  info: {
    50: 'hsl(200, 100%, 95%)',
    500: 'hsl(200, 100%, 50%)',
    900: 'hsl(200, 100%, 10%)',
  },
} as const;

const baseColors = {
  background: {
    primary: 'hsl(240, 15%, 8%)',    // メイン背景
    secondary: 'hsl(240, 15%, 12%)', // セカンダリ背景
    tertiary: 'hsl(240, 15%, 18%)',  // サード背景
  },
  text: {
    primary: 'hsl(0, 0%, 98%)',      // メインテキスト
    secondary: 'hsl(240, 8%, 70%)',  // セカンダリテキスト
    muted: 'hsl(240, 8%, 50%)',      // ミュートテキスト
  },
  border: {
    primary: 'hsl(240, 15%, 20%)',   // メインボーダー
    secondary: 'hsl(240, 15%, 30%)', // セカンダリボーダー
    accent: 'hsl(270, 100%, 75%)',   // アクセントボーダー（mysticalテーマ）
  },
} as const;

// テーマ選択
// 設定ファイルから自動選択
const selectedTheme = {
  mystical: mysticalTheme,
  modern: modernTheme,
  natural: naturalTheme,
  warm: warmTheme,
  minimal: minimalTheme,
}[THEME_CONFIG.current];

export const colors = {
  primary: selectedTheme.primary,
  secondary: secondaryColors,
  accent: selectedTheme.accent,
  semantic: semanticColors,
  background: baseColors.background,
  text: baseColors.text,
  border: baseColors.border,
} as const;

// CSS変数用のカラー定義
export const cssVariables = {
  '--color-primary': colors.primary[500],
  '--color-primary-600': colors.primary[600],
  '--color-primary-foreground': colors.text.primary,
  '--color-secondary': colors.secondary[500],
  '--color-secondary-foreground': colors.text.primary,
  '--color-accent': colors.accent[500],
  '--color-accent-foreground': colors.text.primary,
  '--color-background': colors.background.primary,
  '--color-foreground': colors.text.primary,
  '--color-muted': colors.background.tertiary,
  '--color-muted-foreground': colors.text.secondary,
  '--color-border': colors.border.primary,
  '--color-input': colors.border.primary,
  '--color-ring': colors.primary[500],
  '--color-error-500': colors.semantic.error[500],
  '--color-error-600': colors.semantic.error[500], // 600がないので500を使用
  '--color-success-500': colors.semantic.success[500],
  '--color-success-600': colors.semantic.success[500], // 600がないので500を使用
  '--color-warning-500': colors.semantic.warning[500],
  '--color-warning-600': colors.semantic.warning[500], // 600がないので500を使用
  '--color-info-500': colors.semantic.info[500],
  '--color-info-600': colors.semantic.info[500], // 600がないので500を使用
} as const;
