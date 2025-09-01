import React, { useState } from 'react';
import { UniversalTool as UniversalToolType, GenerationResult } from '../types/universal-tool';
import { UNIVERSAL_TOOLS, getToolById } from '../config/universal-tools';
import { ToolSelectionPage } from './pages/ToolSelectionPage';
import { InputOutputPage } from './pages/InputOutputPage';
import { HistoryPage } from './pages/HistoryPage';
import { Banana } from 'lucide-react';

type Page = 'tool-selection' | 'input-output' | 'history';

export const UniversalTool: React.FC = () => {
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
    <div className="min-h-screen relative overflow-hidden">
      {/* アニメーション背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="absolute top-16 left-16 w-24 h-24 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-lg animate-pulse"></div>
        <div className="absolute top-32 right-24 w-20 h-20 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-md animate-bounce"></div>
        <div className="absolute bottom-24 left-1/3 w-32 h-32 bg-gradient-to-r from-indigo-400/15 to-blue-400/15 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-16 right-16 w-20 h-20 bg-gradient-to-r from-cyan-400/20 to-teal-400/20 rounded-full blur-lg animate-bounce"></div>
      </div>

      <div className="relative z-10">
        {/* ヘッダー */}
        <div className="w-full pt-2 pb-2 mb-4 bg-white/20 backdrop-blur-sm shadow-lg">
          <div className="flex items-center justify-between px-4">
            <div className="flex items-center">
              <div className="p-2">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                  <Banana className="inline-block mr-2 w-10 h-10 text-white bg-yellow-300 rounded-sm p-1" />
                  <span className="hidden lg:inline text-2xl font-bold">Bananano AI - 汎用ツール</span>
                </h1>
              </div>
              <p className="hidden lg:block text-sm text-gray-500/70 font-medium ml-4">
                1つのツールで様々なAI画像生成・編集を実現
              </p>
            </div>

            {/* ナビゲーション */}
            <div className="flex gap-4">
              <button
                onClick={handleNavigateToToolSelection}
                className={`px-3 py-2 font-medium transition-all duration-300 text-sm ${
                  currentPage === 'tool-selection'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 border-b-2 border-transparent hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                ツール選択
              </button>
              <button
                onClick={handleNavigateToHistory}
                className={`px-3 py-2 font-medium transition-all duration-300 text-sm ${
                  currentPage === 'history'
                    ? 'text-green-600 border-b-2 border-green-600'
                    : 'text-gray-500 border-b-2 border-transparent hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                履歴管理
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4">
          {renderCurrentPage()}
        </div>
      </div>
    </div>
  );
};
