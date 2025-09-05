import { GeminiImageTheme } from '../types/theme';

// プリセットテーマ定義
export const presetThemes: Record<string, Partial<GeminiImageTheme>> = {
  // デフォルトテーマ（シンプル）
  default: {},
  
  // モダンテーマ
  modern: {
    colors: {
      primary: 'indigo-600',
      secondary: 'emerald-600',
      accent: 'violet-600',
      background: {
        primary: 'bg-slate-50 dark:bg-slate-900',
        secondary: 'bg-white dark:bg-slate-800',
        tertiary: 'bg-slate-100 dark:bg-slate-700',
      },
      text: {
        primary: 'text-slate-900 dark:text-white',
        secondary: 'text-slate-700 dark:text-slate-300',
        muted: 'text-slate-500 dark:text-slate-400',
      },
      border: {
        primary: 'border-slate-200 dark:border-slate-700',
        secondary: 'border-slate-300 dark:border-slate-600',
      },
    },
    layout: {
      maxWidth: 'max-w-7xl',
      padding: {
        container: 'px-6 py-8',
        section: 'px-6 py-6',
        component: 'px-4 py-3',
      },
    },
  },
  
  // ミニマルテーマ
  minimal: {
    colors: {
      primary: 'gray-600',
      secondary: 'gray-500',
      accent: 'gray-400',
      background: {
        primary: 'bg-white dark:bg-gray-900',
        secondary: 'bg-gray-50 dark:bg-gray-800',
        tertiary: 'bg-gray-100 dark:bg-gray-700',
      },
      text: {
        primary: 'text-gray-900 dark:text-white',
        secondary: 'text-gray-600 dark:text-gray-300',
        muted: 'text-gray-400 dark:text-gray-500',
      },
      border: {
        primary: 'border-gray-200 dark:border-gray-700',
        secondary: 'border-gray-300 dark:border-gray-600',
      },
    },
    layout: {
      maxWidth: 'max-w-5xl',
      padding: {
        container: 'px-4 py-6',
        section: 'px-4 py-4',
        component: 'px-3 py-2',
      },
    },
  },
  
  // カラフルテーマ
  colorful: {
    colors: {
      primary: 'purple-600',
      secondary: 'pink-600',
      accent: 'orange-500',
      background: {
        primary: 'bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900 dark:to-pink-900',
        secondary: 'bg-white dark:bg-gray-800',
        tertiary: 'bg-purple-100 dark:bg-purple-800',
      },
      text: {
        primary: 'text-gray-900 dark:text-white',
        secondary: 'text-gray-700 dark:text-gray-300',
        muted: 'text-gray-500 dark:text-gray-400',
      },
      border: {
        primary: 'border-purple-200 dark:border-purple-700',
        secondary: 'border-pink-200 dark:border-pink-700',
      },
    },
    layout: {
      maxWidth: 'max-w-6xl',
      padding: {
        container: 'px-6 py-8',
        section: 'px-6 py-6',
        component: 'px-4 py-3',
      },
    },
  },
  
  // ダークテーマ
  dark: {
    colors: {
      primary: 'cyan-400',
      secondary: 'emerald-400',
      accent: 'violet-400',
      background: {
        primary: 'bg-gray-900',
        secondary: 'bg-gray-800',
        tertiary: 'bg-gray-700',
      },
      text: {
        primary: 'text-white',
        secondary: 'text-gray-300',
        muted: 'text-gray-400',
      },
      border: {
        primary: 'border-gray-700',
        secondary: 'border-gray-600',
      },
    },
    layout: {
      maxWidth: 'max-w-6xl',
      padding: {
        container: 'px-4 py-8',
        section: 'px-4 py-6',
        component: 'px-3 py-2',
      },
    },
  },
};

// テーマ取得関数
export function getPresetTheme(themeName: string): Partial<GeminiImageTheme> {
  return presetThemes[themeName] || presetThemes.default;
}

// 利用可能なテーマ名のリスト
export const availableThemes = Object.keys(presetThemes);

// テーマ検証関数
export function validateTheme(theme: Partial<GeminiImageTheme>): boolean {
  // 基本的な検証ロジック
  if (!theme.colors?.primary || !theme.colors?.secondary) {
    return false;
  }
  return true;
}
