import React, { createContext, useContext, ReactNode, useEffect, useState } from 'react';
import { GeminiImageTheme, defaultTheme, mergeTheme } from '../types/theme';

// テーマコンテキスト
const GeminiImageThemeContext = createContext<GeminiImageTheme>(defaultTheme);

// ダークモードコンテキスト
const DarkModeContext = createContext<{
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  currentMode: 'light' | 'dark';
}>({
  isDarkMode: false,
  toggleDarkMode: () => {},
  currentMode: 'light',
});

// テーマプロバイダーのプロパティ
interface GeminiImageThemeProviderProps {
  theme?: Partial<GeminiImageTheme>;
  children: ReactNode;
}

// テーマプロバイダーコンポーネント
export const GeminiImageThemeProvider: React.FC<GeminiImageThemeProviderProps> = ({
  theme = {},
  children
}) => {
  const [currentMode, setCurrentMode] = useState<'light' | 'dark'>('light');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // ダークモードの状態を管理
  useEffect(() => {
    setIsDarkMode(currentMode === 'dark');
  }, [currentMode]);

  // HTML要素にダークモードクラスを適用
  useEffect(() => {
    const html = document.documentElement;
    if (isDarkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDarkMode]);

  // ダークモード切り替え関数
  const toggleDarkMode = () => {
    console.log('toggleDarkMode called, current:', currentMode);
    setCurrentMode(prev => {
      const newMode = prev === 'dark' ? 'light' : 'dark';
      console.log('Switching from', prev, 'to', newMode);
      return newMode;
    });
  };

  // デフォルトテーマとカスタムテーマをマージ
  const mergedTheme = mergeTheme(defaultTheme, theme);

  return (
    <DarkModeContext.Provider value={{ isDarkMode, toggleDarkMode, currentMode }}>
      <GeminiImageThemeContext.Provider value={mergedTheme}>
        {children}
      </GeminiImageThemeContext.Provider>
    </DarkModeContext.Provider>
  );
};

// テーマフック
export const useGeminiImageTheme = (): GeminiImageTheme => {
  const theme = useContext(GeminiImageThemeContext);
  if (!theme) {
    throw new Error('useGeminiImageTheme must be used within a GeminiImageThemeProvider');
  }
  return theme;
};

// ダークモードフック
export const useDarkMode = () => {
  const context = useContext(DarkModeContext);
  if (!context) {
    throw new Error('useDarkMode must be used within a GeminiImageThemeProvider');
  }
  return context;
};

// テーマユーティリティ関数
export const useThemeClass = (baseClass: string, themeClass?: string): string => {
  const theme = useGeminiImageTheme();
  return themeClass ? `${baseClass} ${themeClass}` : baseClass;
};

// カラーユーティリティ
export const useThemeColor = (colorKey: keyof GeminiImageTheme['colors']): string => {
  const theme = useGeminiImageTheme();
  return theme.colors[colorKey];
};

// レイアウトユーティリティ
export const useThemeLayout = (layoutKey: keyof GeminiImageTheme['layout']): string => {
  const theme = useGeminiImageTheme();
  return theme.layout[layoutKey];
};

// タイポグラフィユーティリティ
export const useThemeTypography = (typographyKey: keyof GeminiImageTheme['typography']): string => {
  const theme = useGeminiImageTheme();
  return theme.typography[typographyKey];
};
