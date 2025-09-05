import React from 'react';
import { Image } from 'lucide-react';
import { useGeminiImageTheme } from './GeminiImageThemeProvider';
import { DarkModeToggle } from './ui/DarkModeToggle';

interface GeminiImageHeaderProps {
  currentPage?: 'tool-selection' | 'input-output' | 'history';
  onNavigateToToolSelection?: () => void;
  onNavigateToHistory?: () => void;
}

export const GeminiImageHeader: React.FC<GeminiImageHeaderProps> = ({
  currentPage = 'tool-selection',
  onNavigateToToolSelection,
  onNavigateToHistory
}) => {
  const theme = useGeminiImageTheme();

  return (
    <header className={`border-b ${theme.colors.border.primary} ${theme.colors.background.primary}`}>
      <div className={`${theme.layout.maxWidth} mx-auto ${theme.layout.padding.container} px-4 sm:px-6 lg:px-8`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-4">
          {/* ブランド部分 */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="flex items-center space-x-2">
              <Image className={`w-6 h-6 sm:w-8 sm:h-8 ${theme.colors.primary}`} />
              <h1 className={`${theme.typography.fontSize.lg} sm:${theme.typography.fontSize.xl} ${theme.typography.fontWeight.semibold} ${theme.colors.text.primary}`}>
                {theme.branding.name}
              </h1>
            </div>
            <p className={`hidden lg:block ${theme.typography.fontSize.sm} ${theme.colors.text.muted}`}>
              {theme.branding.description}
            </p>
          </div>

          {/* ナビゲーションとダークモード切り替え */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 w-full sm:w-auto">
            {/* ナビゲーション */}
            <nav className="flex flex-col sm:flex-row gap-2 sm:gap-6 w-full sm:w-auto">
              <button
                onClick={onNavigateToToolSelection}
                className={`px-3 py-2 ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} rounded-md transition-colors text-left sm:text-center ${
                  currentPage === 'tool-selection'
                    ? `bg-slate-600 text-white shadow-md border border-slate-500`
                    : `text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800`
                }`}
              >
                🛠️ ツール選択
              </button>
              <button
                onClick={onNavigateToHistory}
                className={`px-3 py-2 ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} rounded-md transition-colors text-left sm:text-center ${
                  currentPage === 'history'
                    ? `bg-slate-600 text-white shadow-md border border-slate-500`
                    : `text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800`
                }`}
              >
                📚 履歴管理
              </button>
            </nav>
            
            {/* ダークモード切り替えスイッチ */}
            <div className="flex items-center gap-2 border-t sm:border-t-0 sm:border-l border-gray-300 dark:border-gray-600 pt-2 sm:pt-0 sm:pl-4 w-full sm:w-auto">
              <span className={`text-xs text-gray-600 dark:text-gray-400 hidden sm:inline`}>ダークモード:</span>
              <span className={`text-xs text-gray-600 dark:text-gray-400 sm:hidden`}>テーマ:</span>
              <DarkModeToggle size="sm" showLabel={false} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
