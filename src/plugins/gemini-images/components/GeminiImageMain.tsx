import React, { useState } from 'react';
import { UniversalTool as UniversalToolType, GenerationResult } from '../types/universal-tool';
import { UNIVERSAL_TOOLS, getToolById } from '../config/universal-tools';
import { ToolSelectionPage } from './pages/ToolSelectionPage';
import { InputOutputPage } from './pages/InputOutputPage';
import { HistoryPage } from './pages/HistoryPage';
import { GeminiImageHeader } from './GeminiImageHeader';
import { useGeminiImageTheme } from './GeminiImageThemeProvider';
import { GeminiImageTheme } from '../types/theme';

type Page = 'tool-selection' | 'input-output' | 'history';

interface GeminiImageMainProps {
  theme?: Partial<GeminiImageTheme>;
}

export const GeminiImageMain: React.FC<GeminiImageMainProps> = ({ theme }) => {
  const [currentPage, setCurrentPage] = useState<Page>('tool-selection');
  const [selectedTool, setSelectedTool] = useState<UniversalToolType | null>(null);
  const [generationResults, setGenerationResults] = useState<GenerationResult[]>([]);
  const [currentResult, setCurrentResult] = useState<GenerationResult | null>(null);
  const themeContext = useGeminiImageTheme();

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
    <div className={`min-h-screen ${themeContext.colors.background.primary}`}>
      {/* ヘッダー */}
      <GeminiImageHeader
        currentPage={currentPage}
        onNavigateToToolSelection={handleNavigateToToolSelection}
        onNavigateToHistory={handleNavigateToHistory}
      />

      {/* メインコンテンツ */}
      <div className={`mx-auto ${themeContext.layout.maxWidth} ${themeContext.layout.padding.container} px-4 sm:px-6 lg:px-8`}>
        <div className="w-full max-w-7xl mx-auto">
          {renderCurrentPage()}
        </div>
      </div>
    </div>
  );
};
