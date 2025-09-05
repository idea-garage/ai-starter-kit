import React, { useState } from 'react';
import { UniversalTool as UniversalToolType, GenerationResult } from '../types/universal-tool';
import { UNIVERSAL_TOOLS, getToolById } from '../config/universal-tools';
import { ToolSelectionPage } from './pages/ToolSelectionPage';
import { InputOutputPage } from './pages/InputOutputPage';
import { HistoryPage } from './pages/HistoryPage';
import { useGeminiImageTheme } from './GeminiImageThemeProvider';
import { Image } from 'lucide-react';

type Page = 'tool-selection' | 'input-output' | 'history';

export const UniversalTool: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('tool-selection');
  const [selectedTool, setSelectedTool] = useState<UniversalToolType | null>(null);
  const [generationResults, setGenerationResults] = useState<GenerationResult[]>([]);
  const [currentResult, setCurrentResult] = useState<GenerationResult | null>(null);
  const theme = useGeminiImageTheme();

  const handleToolSelect = (tool: UniversalToolType) => {
    setSelectedTool(tool);
    setCurrentPage('input-output');
  };

  const handleGenerationComplete = (result: GenerationResult) => {
    setGenerationResults(prev => [result, ...prev]);
    setCurrentResult(result);
  };

  const handleNavigateToHistory = () => {
    setCurrentPage('history');
  };

  const handleNavigateToToolSelection = () => {
    setCurrentPage('tool-selection');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'tool-selection':
        return (
          <ToolSelectionPage
            onToolSelect={handleToolSelect}
          />
        );
      case 'input-output':
        return (
          <InputOutputPage
            tool={selectedTool!}
            onGenerationComplete={handleGenerationComplete}
            onNavigateToHistory={handleNavigateToHistory}
            onNavigateToToolSelection={handleNavigateToToolSelection}
          />
        );
      case 'history':
        return (
          <HistoryPage
            results={generationResults}
            onResultSelect={(result) => {
              setCurrentResult(result);
              setCurrentPage('input-output');
            }}
            onNavigateToToolSelection={handleNavigateToToolSelection}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen relative overflow-hidden ${theme.colors.background.primary}`}>
      {/* アニメーション背景 */}
      <div className={`absolute inset-0 bg-gradient-to-br from-${theme.colors.primary}/5 via-${theme.colors.accent}/5 to-${theme.colors.secondary}/5`}>
        <div className={`absolute top-16 left-16 w-24 h-24 bg-gradient-to-r from-${theme.colors.primary}/20 to-${theme.colors.accent}/20 rounded-full blur-lg animate-pulse`}></div>
        <div className={`absolute top-32 right-24 w-20 h-20 bg-gradient-to-r from-${theme.colors.accent}/20 to-${theme.colors.secondary}/20 rounded-full blur-md animate-bounce`}></div>
        <div className={`absolute bottom-24 left-1/3 w-32 h-32 bg-gradient-to-r from-${theme.colors.secondary}/15 to-${theme.colors.primary}/15 rounded-full blur-xl animate-pulse`}></div>
        <div className={`absolute bottom-16 right-16 w-20 h-20 bg-gradient-to-r from-${theme.colors.accent}/20 to-${theme.colors.primary}/20 rounded-full blur-lg animate-bounce`}></div>
      </div>

      <div className="relative z-10">
        {/* ヘッダー */}
        <div className={`w-full pt-2 pb-2 mb-4 ${theme.colors.background.secondary} backdrop-blur-sm shadow-lg`}>
          <div className="flex items-center justify-between px-4">
            <div className="flex items-center">
              <div className="p-2">
                <h1 className={`text-3xl font-bold bg-gradient-to-r from-${theme.colors.primary} to-${theme.colors.accent} bg-clip-text text-transparent flex items-center`}>
                  <Image className={`inline-block mr-2 w-10 h-10 text-white bg-${theme.colors.primary} rounded-sm p-1`} />
                  <span className="hidden lg:inline text-2xl font-bold">{theme.branding.name}</span>
                </h1>
              </div>
              <p className={`hidden lg:block ${theme.typography.fontSize.sm} ${theme.colors.text.muted} ${theme.typography.fontWeight.medium} ml-4`}>
                {theme.branding.description}
              </p>
            </div>

            {/* ナビゲーション */}
            <div className="flex gap-4">
              <button
                onClick={handleNavigateToToolSelection}
                className={`px-3 py-2 font-medium transition-all duration-300 ${theme.typography.fontSize.sm} border-b-2 ${
                  currentPage === 'tool-selection'
                    ? `text-${theme.colors.primary} border-${theme.colors.primary}`
                    : `${theme.colors.text.muted} border-transparent hover:${theme.colors.text.secondary} hover:border-${theme.colors.border.secondary}`
                }`}
              >
                ツール選択
              </button>
              <button
                onClick={handleNavigateToHistory}
                className={`px-3 py-2 font-medium transition-all duration-300 ${theme.typography.fontSize.sm} border-b-2 ${
                  currentPage === 'history'
                    ? `text-${theme.colors.secondary} border-${theme.colors.secondary}`
                    : `${theme.colors.text.muted} border-transparent hover:${theme.colors.text.secondary} hover:border-${theme.colors.border.secondary}`
                }`}
              >
                履歴管理
              </button>
            </div>
          </div>
        </div>

        <div className={`mx-auto ${theme.layout.maxWidth} ${theme.layout.padding.container}`}>
          {renderCurrentPage()}
        </div>
      </div>
    </div>
  );
};
