import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useDarkMode } from '../GeminiImageThemeProvider';
import { useGeminiImageTheme } from '../GeminiImageThemeProvider';

interface DarkModeToggleProps {
  className?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const DarkModeToggle: React.FC<DarkModeToggleProps> = ({
  className = '',
  showLabel = false,
  size = 'md'
}) => {
  const { isDarkMode, toggleDarkMode, currentMode } = useDarkMode();
  const theme = useGeminiImageTheme();

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  const getIcon = () => {
    return currentMode === 'dark' ? <Moon className={iconSizes[size]} /> : <Sun className={iconSizes[size]} />;
  };

  const getLabel = () => {
    return currentMode === 'dark' ? 'ダーク' : 'ライト';
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Toggle clicked, current mode:', currentMode);
    toggleDarkMode();
  };



  return (
    <div className={`flex items-center gap-2 min-w-fit ${className}`}>
      {/* メイン切り替えボタン */}
      <button
        type="button"
        onClick={handleClick}
        className={`${sizeClasses[size]} ${
          currentMode === 'dark' 
            ? 'bg-slate-700 hover:bg-slate-600 border-slate-500' 
            : 'bg-slate-500 hover:bg-slate-400 border-slate-400'
        } text-white border rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-md cursor-pointer focus:outline-none focus:ring-2 focus:ring-slate-400`}
        title={`現在: ${getLabel()}モード`}
        aria-label={`${getLabel()}モードに切り替え`}
      >
        {getIcon()}
      </button>

      {/* ラベル表示 */}
      {showLabel && (
        <span className={`${theme.typography.fontSize.sm} text-gray-700 dark:text-white font-medium`}>
          {getLabel()}モード
        </span>
      )}
    </div>
  );
};
