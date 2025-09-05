import React, { useState } from 'react';
import { UniversalTool as UniversalToolType, GenerationResult } from '../types/universal-tool';
import { UNIVERSAL_TOOLS, getToolById } from '../config/universal-tools';
import { ToolSelectionPage } from './pages/ToolSelectionPage';
import { InputOutputPage } from './pages/InputOutputPage';
import { HistoryPage } from './pages/HistoryPage';
import { BanananoHeader } from './BanananoHeader';

type Page = 'tool-selection' | 'input-output' | 'history';

export const BanananoMain: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('tool-selection');
  const [selectedTool, setSelectedTool] = useState<UniversalToolType | null>(null);
  const [generationResults, setGenerationResults] = useState<GenerationResult[]>([]);
  const [currentResult, setCurrentResult] = useState<GenerationResult | null>(null);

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
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* ヘッダー */}
      <BanananoHeader
        currentPage={currentPage}
        onNavigateToToolSelection={handleNavigateToToolSelection}
        onNavigateToHistory={handleNavigateToHistory}
      />

      {/* メインコンテンツ */}
      <div className="mx-auto max-w-6xl px-4 py-8">
        {renderCurrentPage()}
      </div>
    </div>
  );
};
