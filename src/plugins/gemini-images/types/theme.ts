// デザインカスタマイズ用テーマ型定義

export interface GeminiImageTheme {
  // カラーテーマ
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: {
      primary: string;
      secondary: string;
      tertiary: string;
    };
    text: {
      primary: string;
      secondary: string;
      muted: string;
    };
    border: {
      primary: string;
      secondary: string;
    };
    status: {
      success: string;
      warning: string;
      error: string;
      info: string;
    };
  };
  
  // ブランディング
  branding: {
    name: string;
    logo?: React.ComponentType<{ className?: string }>;
    description?: string;
  };
  
  // レイアウト設定
  layout: {
    maxWidth: string;
    padding: {
      container: string;
      section: string;
      component: string;
    };
    spacing: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
      xl: string;
    };
  };
  
  // タイポグラフィ
  typography: {
    fontFamily: {
      sans: string;
      mono: string;
    };
    fontSize: {
      xs: string;
      sm: string;
      base: string;
      lg: string;
      xl: string;
      '2xl': string;
      '3xl': string;
    };
    fontWeight: {
      normal: string;
      medium: string;
      semibold: string;
      bold: string;
    };
  };
  
  // アニメーション
  animation: {
    duration: {
      fast: string;
      normal: string;
      slow: string;
    };
    easing: {
      ease: string;
      easeIn: string;
      easeOut: string;
      easeInOut: string;
    };
  };
  
  // コンポーネント固有のスタイル
  components: {
    button: {
      base: string;
      primary: string;
      secondary: string;
      outline: string;
      ghost: string;
    };
    card: {
      base: string;
      elevated: string;
      outlined: string;
    };
    input: {
      base: string;
      error: string;
    };
  };

  // ダークモード設定
  darkMode?: {
    forced?: 'light' | 'dark' | 'auto';
    class?: string;
  };
}

// デフォルトテーマ
export const defaultTheme: GeminiImageTheme = {
  colors: {
    primary: 'slate-600',
    secondary: 'slate-500',
    accent: 'slate-700',
    background: {
      primary: 'bg-white dark:bg-gray-900',
      secondary: 'bg-gray-50 dark:bg-gray-800',
      tertiary: 'bg-gray-100 dark:bg-gray-700',
    },
    text: {
      primary: 'text-gray-900 dark:text-white',
      secondary: 'text-gray-700 dark:text-gray-300',
      muted: 'text-gray-500 dark:text-gray-400',
    },
    border: {
      primary: 'border-gray-200 dark:border-gray-700',
      secondary: 'border-gray-300 dark:border-gray-600',
    },
    status: {
      success: 'slate-600',
      warning: 'slate-500',
      error: 'slate-700',
      info: 'slate-500',
    },
  },
  branding: {
    name: 'Gemini Image AI',
    description: 'Google Gemini AI を使用した画像生成・編集ツール',
  },
  layout: {
    maxWidth: 'max-w-6xl',
    padding: {
      container: 'px-4 py-8',
      section: 'px-4 py-6',
      component: 'px-3 py-2',
    },
    spacing: {
      xs: 'space-y-1',
      sm: 'space-y-2',
      md: 'space-y-4',
      lg: 'space-y-6',
      xl: 'space-y-8',
    },
  },
  typography: {
    fontFamily: {
      sans: 'font-sans',
      mono: 'font-mono',
    },
    fontSize: {
      xs: 'text-xs',
      sm: 'text-sm',
      base: 'text-base',
      lg: 'text-lg',
      xl: 'text-xl',
      '2xl': 'text-2xl',
      '3xl': 'text-3xl',
    },
    fontWeight: {
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
    },
  },
  animation: {
    duration: {
      fast: 'duration-150',
      normal: 'duration-300',
      slow: 'duration-500',
    },
    easing: {
      ease: 'ease',
      easeIn: 'ease-in',
      easeOut: 'ease-out',
      easeInOut: 'ease-in-out',
    },
  },
  components: {
    button: {
      base: 'inline-flex items-center justify-center rounded-md font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
      primary: 'bg-slate-600 text-white hover:bg-slate-700 focus:ring-slate-500 active:bg-slate-800',
      secondary: 'bg-slate-500 text-white hover:bg-slate-600 focus:ring-slate-500 active:bg-slate-700',
      outline: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-gray-500',
      ghost: 'text-gray-700 hover:bg-gray-100 focus:ring-gray-500',
    },
    card: {
      base: 'bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm',
      elevated: 'bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-lg',
      outlined: 'bg-white dark:bg-gray-800 rounded-lg border-2 border-gray-300 dark:border-gray-600',
    },
    input: {
      base: 'block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 disabled:bg-gray-50 disabled:text-gray-500',
      error: 'border-slate-300 focus:border-slate-500 focus:ring-slate-500',
    },
  },
  darkMode: {
    forced: 'auto',
    class: 'dark',
  },
};

// テーママージ関数
export function mergeTheme(
  baseTheme: GeminiImageTheme,
  customTheme: Partial<GeminiImageTheme>
): GeminiImageTheme {
  return {
    ...baseTheme,
    ...customTheme,
    colors: {
      ...baseTheme.colors,
      ...customTheme.colors,
      background: {
        ...baseTheme.colors.background,
        ...customTheme.colors?.background,
      },
      text: {
        ...baseTheme.colors.text,
        ...customTheme.colors?.text,
      },
      border: {
        ...baseTheme.colors.border,
        ...customTheme.colors?.border,
      },
      status: {
        ...baseTheme.colors.status,
        ...customTheme.colors?.status,
      },
    },
    branding: {
      ...baseTheme.branding,
      ...customTheme.branding,
    },
    layout: {
      ...baseTheme.layout,
      ...customTheme.layout,
      padding: {
        ...baseTheme.layout.padding,
        ...customTheme.layout?.padding,
      },
      spacing: {
        ...baseTheme.layout.spacing,
        ...customTheme.layout?.spacing,
      },
    },
    typography: {
      ...baseTheme.typography,
      ...customTheme.typography,
      fontFamily: {
        ...baseTheme.typography.fontFamily,
        ...customTheme.typography?.fontFamily,
      },
      fontSize: {
        ...baseTheme.typography.fontSize,
        ...customTheme.typography?.fontSize,
      },
      fontWeight: {
        ...baseTheme.typography.fontWeight,
        ...customTheme.typography?.fontWeight,
      },
    },
    animation: {
      ...baseTheme.animation,
      ...customTheme.animation,
      duration: {
        ...baseTheme.animation.duration,
        ...customTheme.animation?.duration,
      },
      easing: {
        ...baseTheme.animation.easing,
        ...customTheme.animation?.easing,
      },
    },
    components: {
      ...baseTheme.components,
      ...customTheme.components,
      button: {
        ...baseTheme.components.button,
        ...customTheme.components?.button,
      },
      card: {
        ...baseTheme.components.card,
        ...customTheme.components?.card,
      },
      input: {
        ...baseTheme.components.input,
        ...customTheme.components?.input,
      },
    },
    darkMode: {
      ...baseTheme.darkMode,
      ...customTheme.darkMode,
    },
  };
}
