import React, { useState } from 'react';
import { GenerationResult } from '../types/universal-tool';
import { getToolById } from '../config/universal-tools';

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

  if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">📚</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          履歴がありません
        </h3>
        <p className="text-gray-500">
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
    <div className="space-y-6">
      {/* 検索・フィルター */}
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              検索
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="プロンプトで検索..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              ツール
            </label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
            <label className="block text-sm font-medium text-gray-700 mb-1">
              並び順
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'date' | 'tool')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="date">日時順</option>
              <option value="tool">ツール順</option>
            </select>
          </div>
        </div>
      </div>

      {/* 統計情報 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <div className="text-2xl font-bold text-blue-900">{results.length}</div>
          <div className="text-sm text-blue-700">総生成数</div>
        </div>
        <div className="bg-green-50 rounded-lg p-4 border border-green-200">
          <div className="text-2xl font-bold text-green-900">
            {results.filter(r => r.isFavorite).length}
          </div>
          <div className="text-sm text-green-700">お気に入り</div>
        </div>
        <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
          <div className="text-2xl font-bold text-purple-900">{uniqueTools.length}</div>
          <div className="text-sm text-purple-700">使用ツール数</div>
        </div>
        <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
          <div className="text-2xl font-bold text-orange-900">
            {results.length > 0 ? Math.round(results.length / 7) : 0}
          </div>
          <div className="text-sm text-orange-700">週平均</div>
        </div>
      </div>

      {/* 履歴一覧 */}
      <div className="space-y-4">
        <h4 className="text-lg font-medium text-gray-900">
          履歴 ({filteredResults.length}件)
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sortedResults.map((result) => {
            const tool = getToolById(result.toolId);
            return (
              <div
                key={result.id}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => onResultSelect(result)}
              >
                {/* サムネイル */}
                <div className="relative">
                  <img
                    src={result.outputImage}
                    alt="生成画像"
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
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
                        : 'bg-white/80 text-gray-600 hover:bg-yellow-500 hover:text-white'
                    } transition-colors`}
                  >
                    ⭐
                  </button>
                </div>
                
                {/* 情報 */}
                <div className="p-3">
                  <p className="text-sm text-gray-900 font-medium mb-2 line-clamp-2">
                    {result.prompt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{new Date(result.timestamp).toLocaleDateString('ja-JP')}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteResult(result.id);
                      }}
                      className="text-red-500 hover:text-red-700"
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
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <h4 className="text-lg font-medium text-gray-900 mb-3">一括操作</h4>
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
              💾 選択したものをエクスポート
            </button>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
              📤 クラウドに保存
            </button>
            <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm">
              📊 詳細分析
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

