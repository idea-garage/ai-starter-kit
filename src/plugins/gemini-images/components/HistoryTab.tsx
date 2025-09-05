import React, { useState } from 'react';
import { GenerationResult } from '../types/universal-tool';
import { getToolById } from '../config/universal-tools';
import { useGeminiImageTheme } from './GeminiImageThemeProvider';

interface HistoryTabProps {
  results: GenerationResult[];
  onResultSelect: (result: GenerationResult) => void;
}

export const HistoryTab: React.FC<HistoryTabProps> = ({
  results,
  onResultSelect
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'tool'>('date');
  const theme = useGeminiImageTheme();

  if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">📚</div>
        <h3 className={`${theme.typography.fontSize.lg} ${theme.typography.fontWeight.medium} ${theme.colors.text.primary} mb-2`}>
          履歴がありません
        </h3>
        <p className={`${theme.colors.text.muted}`}>
          画像を生成すると、ここに履歴が表示されます
        </p>
      </div>
    );
  }

  // フィルタリングとソート
  const filteredResults = results.filter(result => {
    const matchesSearch = result.prompt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || result.toolId === filterType;
    return matchesSearch && matchesType;
  });

  const sortedResults = [...filteredResults].sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    } else {
      return a.toolId.localeCompare(b.toolId);
    }
  });

  const uniqueTools = Array.from(new Set(results.map(r => r.toolId)));

  const handleDeleteResult = (resultId: string) => {
    // TODO: 削除機能の実装
    console.log('削除:', resultId);
  };

  const handleToggleFavorite = (resultId: string) => {
    // TODO: お気に入り切り替え機能の実装
    console.log('お気に入り切り替え:', resultId);
  };

  return (
    <div className={`${theme.layout.spacing.lg}`}>
      {/* 検索・フィルター */}
      <div className={`${theme.components.card.base} ${theme.layout.padding.section}`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className={`block ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} ${theme.colors.text.secondary} mb-1`}>
              検索
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="プロンプトで検索..."
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-${theme.colors.primary} focus:border-transparent ${theme.components.input.base}`}
            />
          </div>
          
          <div>
            <label className={`block ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} ${theme.colors.text.secondary} mb-1`}>
              ツール
            </label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-${theme.colors.primary} focus:border-transparent ${theme.components.input.base}`}
            >
              <option value="all">すべて</option>
              {uniqueTools.map(toolId => {
                const tool = getToolById(toolId);
                return (
                  <option key={toolId} value={toolId}>
                    {tool?.name || toolId}
                  </option>
                );
              })}
            </select>
          </div>
          
          <div>
            <label className={`block ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} ${theme.colors.text.secondary} mb-1`}>
              並び順
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'date' | 'tool')}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-${theme.colors.primary} focus:border-transparent ${theme.components.input.base}`}
            >
              <option value="date">日時順</option>
              <option value="tool">ツール順</option>
            </select>
          </div>
        </div>
      </div>

      {/* 統計情報 */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className={`bg-${theme.colors.primary}/10 rounded-lg p-4 border border-${theme.colors.primary}/20`}>
          <div className={`text-2xl ${theme.typography.fontWeight.bold} text-${theme.colors.primary}`}>{results.length}</div>
          <div className={`${theme.typography.fontSize.sm} text-${theme.colors.primary}/80`}>総生成数</div>
        </div>
        <div className={`bg-${theme.colors.secondary}/10 rounded-lg p-4 border border-${theme.colors.secondary}/20`}>
          <div className={`text-2xl ${theme.typography.fontWeight.bold} text-${theme.colors.secondary}`}>
            {results.filter(r => r.isFavorite).length}
          </div>
          <div className={`${theme.typography.fontSize.sm} text-${theme.colors.secondary}/80`}>お気に入り</div>
        </div>
        <div className={`bg-${theme.colors.accent}/10 rounded-lg p-4 border border-${theme.colors.accent}/20`}>
          <div className={`text-2xl ${theme.typography.fontWeight.bold} text-${theme.colors.accent}`}>{uniqueTools.length}</div>
          <div className={`${theme.typography.fontSize.sm} text-${theme.colors.accent}/80`}>使用ツール数</div>
        </div>
        <div className={`bg-${theme.colors.status.warning}/10 rounded-lg p-4 border border-${theme.colors.status.warning}/20`}>
          <div className={`text-2xl ${theme.typography.fontWeight.bold} text-${theme.colors.status.warning}`}>
            {results.length > 0 ? Math.round(results.length / 7) : 0}
          </div>
          <div className={`${theme.typography.fontSize.sm} text-${theme.colors.status.warning}/80`}>週平均</div>
        </div>
      </div>

      {/* 履歴一覧 */}
      <div className={`${theme.layout.spacing.lg}`}>
        <h4 className={`${theme.typography.fontSize.lg} ${theme.typography.fontWeight.medium} ${theme.colors.text.primary}`}>
          履歴 ({filteredResults.length}件)
        </h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {sortedResults.map((result) => {
            const tool = getToolById(result.toolId);
            return (
              <div
                key={result.id}
                className={`${theme.components.card.base} overflow-hidden hover:shadow-md transition-shadow cursor-pointer`}
                onClick={() => onResultSelect(result)}
              >
                {/* サムネイル */}
                <div className="relative">
                  <img
                    src={result.outputImage}
                    alt="生成画像"
                    className="w-full h-24 sm:h-32 object-cover"
                  />
                  <div className={`absolute top-2 left-2 bg-black/50 text-white ${theme.typography.fontSize.xs} px-2 py-1 rounded`}>
                    {tool?.icon} {tool?.name}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleFavorite(result.id);
                    }}
                    className={`absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center ${
                      result.isFavorite
                        ? 'bg-yellow-500 text-white'
                        : `${theme.colors.background.secondary} ${theme.colors.text.muted} hover:bg-yellow-500 hover:text-white`
                    } transition-colors`}
                  >
                    ⭐
                  </button>
                </div>
                
                {/* 情報 */}
                <div className={`${theme.layout.padding.component}`}>
                  <p className={`${theme.typography.fontSize.sm} ${theme.colors.text.primary} ${theme.typography.fontWeight.medium} mb-2 line-clamp-2`}>
                    {result.prompt}
                  </p>
                  <div className={`flex items-center justify-between text-xs ${theme.colors.text.muted}`}>
                    <span className={`${theme.colors.text.muted}`}>{new Date(result.timestamp).toLocaleDateString('ja-JP')}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteResult(result.id);
                      }}
                      className={`text-${theme.colors.status.error} hover:text-${theme.colors.status.error}/80`}
                    >
                      削除
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 一括操作 */}
      {filteredResults.length > 0 && (
        <div className={`${theme.colors.background.tertiary} rounded-lg p-4 border ${theme.colors.border.primary}`}>
          <h4 className={`${theme.typography.fontSize.lg} ${theme.typography.fontWeight.medium} ${theme.colors.text.primary} mb-3`}>一括操作</h4>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <button className={`px-4 py-2 bg-${theme.colors.primary} text-white rounded-lg hover:bg-${theme.colors.primary}/80 transition-colors ${theme.typography.fontSize.sm} w-full sm:w-auto`}>
              💾 選択したものをエクスポート
            </button>
            <button className={`px-4 py-2 bg-${theme.colors.secondary} text-white rounded-lg hover:bg-${theme.colors.secondary}/80 transition-colors ${theme.typography.fontSize.sm} w-full sm:w-auto`}>
              📤 クラウドに保存
            </button>
            <button className={`px-4 py-2 bg-${theme.colors.accent} text-white rounded-lg hover:bg-${theme.colors.accent}/80 transition-colors ${theme.typography.fontSize.sm} w-full sm:w-auto`}>
              📊 詳細分析
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

