import { useEffect } from 'react';
import { THEME_CONFIG } from '../config/theme';

/**
 * テーマフック
 * 設定ファイルのテーマに応じてCSSファイルを動的に読み込み
 */
export const useTheme = () => {
  useEffect(() => {
    // HTML要素にテーマ属性を設定
    document.documentElement.setAttribute('data-theme', THEME_CONFIG.current);
    
    // ライト・ダークモードを設定
    document.documentElement.setAttribute('data-color-scheme', THEME_CONFIG.colorScheme);
    
    // テーマに応じてCSSファイルを動的に読み込み
    const themeCssId = 'theme-css';
    let existingLink = document.getElementById(themeCssId) as HTMLLinkElement;
    
    if (existingLink) {
      existingLink.remove();
    }
    
    const link = document.createElement('link');
    link.id = themeCssId;
    link.rel = 'stylesheet';
    link.href = `/src/design-system/styles/themes/${THEME_CONFIG.current}.css`;
    document.head.appendChild(link);
    
    // デバッグ用：現在のテーマ情報をコンソールに出力
    console.log('Theme applied:', {
      theme: THEME_CONFIG.current,
      colorScheme: THEME_CONFIG.colorScheme,
      cssFile: `${THEME_CONFIG.current}.css`
    });
    
    // CSS変数が正しく読み込まれたか確認
    setTimeout(() => {
      const accentValue = getComputedStyle(document.documentElement).getPropertyValue('--accent');
      const inputValue = getComputedStyle(document.documentElement).getPropertyValue('--input');
      console.log('CSS Variables:', {
        '--accent': accentValue,
        '--input': inputValue
      });
    }, 100);
  }, []);

  return {
    currentTheme: THEME_CONFIG.current,
    colorScheme: THEME_CONFIG.colorScheme,
    availableThemes: THEME_CONFIG.themes,
  };
};
