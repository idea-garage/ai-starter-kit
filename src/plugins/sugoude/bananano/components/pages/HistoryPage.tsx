import React, { useState } from 'react';
import { GenerationResult } from '../../types/universal-tool';
import { getToolById } from '../../config/universal-tools';

interface HistoryPageProps {
  results: GenerationResult[];
  onResultSelect: (result: GenerationResult) => void;
  onNavigateToToolSelection: () => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({
  results,
  onResultSelect,
  onNavigateToToolSelection
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'tool'>('date');

  if (results.length === 0) {
    return (
      <div className="space-y-6">
        {/* ページタイトル */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">履歴管理</h2>
          <p className="text-gray-600">生成した画像の履歴を管理できます</p>
        </div>

        {/* 空状態 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 p-12 text-center">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">
            履歴がありません
          </h3>
          <p className="text-gray-500 mb-6">
            画像を生成すると、ここに履歴が表示されます
          </p>
          <button
            onClick={onNavigateToToolSelection}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            ツール選択に戻る
          </button>
        </div>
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
      {/* ページタイトル */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">履歴管理</h2>
        <p className="text-gray-600">生成した画像の履歴を管理できます</p>
      </div>

      {/* 検索・フィルター */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 p-6">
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
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              ツール
            </label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="date">日時順</option>
              <option value="tool">ツール順</option>
            </select>
          </div>
        </div>
      </div>

      {/* 統計情報 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="text-3xl font-bold">{results.length}</div>
          <div className="text-blue-100">総生成数</div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="text-3xl font-bold">
            {results.filter(r => r.isFavorite).length}
          </div>
          <div className="text-green-100">お気に入り</div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="text-3xl font-bold">{uniqueTools.length}</div>
          <div className="text-purple-100">使用ツール数</div>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <div className="text-3xl font-bold">
            {results.length > 0 ? Math.round(results.length / 7) : 0}
          </div>
          <div className="text-orange-100">週平均</div>
        </div>
      </div>

      {/* 履歴一覧 */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-900">
            履歴 ({filteredResults.length}件)
          </h3>
          <button
            onClick={onNavigateToToolSelection}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            ツール選択に戻る
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedResults.map((result) => {
            const tool = getToolById(result.toolId);
            return (
              <div
                key={result.id}
                onClick={() => onResultSelect(result)}
                className="group relative bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:border-blue-300 transition-all duration-300 cursor-pointer"
              >
                {/* サムネイル */}
                <div className="relative">
                  <img
                    src={result.outputImage}
                    alt="生成画像"
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded-lg">
                    {tool?.icon} {tool?.name}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleFavorite(result.id);
                    }}
                    className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      result.isFavorite
                        ? 'bg-yellow-500 text-white'
                        : 'bg-white/80 text-gray-600 hover:bg-yellow-500 hover:text-white'
                    }`}
                  >
                    ⭐
                  </button>
                </div>
                
                {/* 情報 */}
                <div className="p-4">
                  <p className="text-sm text-gray-900 font-medium mb-3 line-clamp-2">
                    {result.prompt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{new Date(result.timestamp).toLocaleDateString('ja-JP')}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteResult(result.id);
                      }}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      削除
                    </button>
                  </div>
                </div>

                {/* ホバー効果 */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 一括操作 */}
      {filteredResults.length > 0 && (
        <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 p-6">
          <h4 className="text-lg font-medium text-gray-900 mb-4">一括操作</h4>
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
