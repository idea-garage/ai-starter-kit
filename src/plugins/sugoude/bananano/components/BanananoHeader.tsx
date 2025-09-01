import React from 'react';
import { Banana } from 'lucide-react';

interface BanananoHeaderProps {
  currentPage?: 'tool-selection' | 'input-output' | 'history';
  onNavigateToToolSelection?: () => void;
  onNavigateToHistory?: () => void;
}

export const BanananoHeader: React.FC<BanananoHeaderProps> = ({
  currentPage = 'tool-selection',
  onNavigateToToolSelection,
  onNavigateToHistory
}) => {
  return (
    <header className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Banana className="w-8 h-8 text-yellow-500" />
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                Bananano AI
              </h1>
            </div>
            <p className="hidden md:block text-sm text-gray-600 dark:text-gray-400">
              汎用AI画像生成・編集ツール
            </p>
          </div>

          {/* ナビゲーション */}
          <nav className="flex space-x-6">
            <button
              onClick={onNavigateToToolSelection}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                currentPage === 'tool-selection'
                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                  : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
              }`}
            >
              ツール選択
            </button>
            <button
              onClick={onNavigateToHistory}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                currentPage === 'history'
                  ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                  : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
              }`}
            >
              履歴管理
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};
