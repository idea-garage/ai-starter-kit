import React, { useState, useEffect } from 'react';
import { Button, Input, Select, Badge } from './ui/index';
import { cn } from '../styles/utils';

interface GenerationHistory {
  id: string;
  type: 'text-to-image' | 'image-edit' | 'style-transfer' | 'iterative-edit' | 'text-render' | 'image-fusion';
  prompt: string;
  imageUrl: string;
  timestamp: Date;
  settings: Record<string, any>;
  isFavorite: boolean;
}

type HistoryTab = 'all' | 'favorites' | 'recent' | 'by-type';

export const HistoryManager: React.FC = () => {
  const [history, setHistory] = useState<GenerationHistory[]>([]);
  const [filteredHistory, setFilteredHistory] = useState<GenerationHistory[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'type'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<HistoryTab>('all');

  const TYPE_OPTIONS = [
    { value: 'all', label: 'すべて' },
    { value: 'text-to-image', label: 'テキスト→画像' },
    { value: 'image-edit', label: '画像編集' },
    { value: 'style-transfer', label: 'スタイル転写' },
    { value: 'iterative-edit', label: '反復編集' },
    { value: 'text-render', label: 'テキスト描画' },
    { value: 'image-fusion', label: '画像融合' },
  ];

  const SORT_OPTIONS = [
    { value: 'date', label: '日時' },
    { value: 'name', label: 'プロンプト' },
    { value: 'type', label: 'タイプ' },
  ];

  const tabs = [
    { id: 'all', label: 'すべて' },
    { id: 'favorites', label: 'お気に入り' },
    { id: 'recent', label: '最近' },
    { id: 'by-type', label: 'タイプ別' },
  ];

  // サンプルデータ（実際の実装ではAPIから取得）
  useEffect(() => {
    const sampleHistory: GenerationHistory[] = [
      {
        id: '1',
        type: 'text-to-image',
        prompt: '光るキノコと幻想的な照明がある魔法の森',
        imageUrl: 'https://via.placeholder.com/300x300/0ea5e9/ffffff?text=Magic+Forest',
        timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30分前
        settings: { style: 'artistic', aspectRatio: '1:1' },
        isFavorite: true,
      },
      {
        id: '2',
        type: 'image-edit',
        prompt: '背景をぼかして、人物をより際立たせる',
        imageUrl: 'https://via.placeholder.com/300x300/10b981/ffffff?text=Edited+Image',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2時間前
        settings: { editType: 'background-blur', intensity: 70 },
        isFavorite: false,
      },
      {
        id: '3',
        type: 'style-transfer',
        prompt: 'スタイル画像の色合いを元画像に適用',
        imageUrl: 'https://via.placeholder.com/300x300/d946ef/ffffff?text=Style+Transfer',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1日前
        settings: { transferStrength: 80, blendMode: 'overlay' },
        isFavorite: true,
      },
    ];
    
    setHistory(sampleHistory);
    setFilteredHistory(sampleHistory);
  }, []);

  // フィルタリングとソート
  useEffect(() => {
    let filtered = history;

    // タブによるフィルタリング
    switch (activeTab) {
      case 'favorites':
        filtered = filtered.filter(item => item.isFavorite);
        break;
      case 'recent':
        const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        filtered = filtered.filter(item => item.timestamp > oneWeekAgo);
        break;
      case 'by-type':
        if (selectedType !== 'all') {
          filtered = filtered.filter(item => item.type === selectedType);
        }
        break;
    }

    // 検索語でフィルタリング
    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.prompt.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // ソート
    filtered.sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'date':
          comparison = a.timestamp.getTime() - b.timestamp.getTime();
          break;
        case 'name':
          comparison = a.prompt.localeCompare(b.prompt);
          break;
        case 'type':
          comparison = a.type.localeCompare(b.type);
          break;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    setFilteredHistory(filtered);
  }, [history, activeTab, selectedType, searchTerm, sortBy, sortOrder]);

  const handleToggleFavorite = (id: string) => {
    setHistory(prev =>
      prev.map(item =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
  };

  const handleSelectItem = (id: string) => {
    setSelectedItems(prev =>
      prev.includes(id)
        ? prev.filter(itemId => itemId !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedItems.length === filteredHistory.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(filteredHistory.map(item => item.id));
    }
  };

  const handleDeleteSelected = () => {
    setHistory(prev => prev.filter(item => !selectedItems.includes(item.id)));
    setSelectedItems([]);
  };

  const handleDownloadSelected = () => {
    selectedItems.forEach(id => {
      const item = history.find(h => h.id === id);
      if (item) {
        const link = document.createElement('a');
        link.href = item.imageUrl;
        link.download = `bananano-${item.type}-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    });
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes}分前`;
    if (hours < 24) return `${hours}時間前`;
    return `${days}日前`;
  };

  const getTypeLabel = (type: string) => {
    const typeMap: Record<string, string> = {
      'text-to-image': 'テキスト→画像',
      'image-edit': '画像編集',
      'style-transfer': 'スタイル転写',
      'iterative-edit': '反復編集',
      'text-render': 'テキスト描画',
      'image-fusion': '画像融合',
    };
    return typeMap[type] || type;
  };

  const getTypeIcon = (type: string) => {
    const iconMap: Record<string, string> = {
      'text-to-image': '🎨',
      'image-edit': '✏️',
      'style-transfer': '🔄',
      'iterative-edit': '🔄',
      'text-render': '📝',
      'image-fusion': '🔗',
    };
    return iconMap[type] || '📷';
  };

  return (
    <div className="space-y-4">
      {/* タブナビゲーション */}
      <div className="bg-white/90 backdrop-blur-sm border border-gray-200/50 rounded-xl shadow-lg">
        <div className="flex gap-1 p-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as HistoryTab)}
              className={`
                relative group flex-1 px-3 py-2 rounded-lg font-medium transition-all duration-300 text-sm
                ${activeTab === tab.id 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md shadow-blue-500/25' 
                  : 'bg-white/70 text-gray-700 hover:bg-white/90 hover:shadow-sm'
                }
                border-2 ${activeTab === tab.id ? 'border-transparent' : 'border-gray-200/50'}
                                  focus:outline-none
              `}
            >
              {/* グロー効果 */}
              {activeTab === tab.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg blur-md opacity-50 animate-pulse"></div>
              )}
              
              {/* ラベル */}
              <span className="relative z-10">{tab.label}</span>
              
              {/* ホバー効果 */}
              {activeTab !== tab.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ミニマル検索・フィルター */}
      <div className="bg-white/90 backdrop-blur-sm border border-gray-200/50 rounded-xl shadow-lg p-3">
        <div className="flex items-center gap-3">
          {/* 検索 */}
          <div className="flex-1">
            <Input
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="プロンプトで検索..."
              className="w-full"
            />
          </div>

          {/* ソート */}
          <div className="w-32">
            <Select
              value={sortBy}
              onChange={setSortBy}
              options={SORT_OPTIONS}
            />
          </div>

          {/* タイプフィルター（タイプ別タブの場合のみ表示） */}
          {activeTab === 'by-type' && (
            <div className="w-32">
              <Select
                value={selectedType}
                onChange={setSelectedType}
                options={TYPE_OPTIONS}
              />
            </div>
          )}

          {/* ソート順 */}
          <div className="flex items-center gap-2">
            <label className="flex items-center text-xs">
              <input
                type="radio"
                value="desc"
                checked={sortOrder === 'desc'}
                onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
                className="mr-1"
              />
              降順
            </label>
            <label className="flex items-center text-xs">
              <input
                type="radio"
                value="asc"
                checked={sortOrder === 'asc'}
                onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
                className="mr-1"
              />
              昇順
            </label>
          </div>
        </div>
      </div>

      {/* 一括操作 */}
      {filteredHistory.length > 0 && (
        <div className="bg-white/90 backdrop-blur-sm border border-gray-200/50 rounded-xl shadow-lg">
          <div className="flex items-center justify-between p-3">
            <div className="flex items-center gap-3">
              <label className="flex items-center text-sm">
                <input
                  type="checkbox"
                  checked={selectedItems.length === filteredHistory.length}
                  onChange={handleSelectAll}
                  className="mr-1"
                />
                すべて選択
              </label>
              <span className="text-xs text-gray-600">
                {selectedItems.length} / {filteredHistory.length} 件選択中
              </span>
            </div>
            
            {selectedItems.length > 0 && (
              <div className="flex gap-2">
                <Button onClick={handleDownloadSelected} variant="outline" size="sm">
                  選択した画像をダウンロード
                </Button>
                <Button onClick={handleDeleteSelected} variant="ghost" size="sm">
                  選択した項目を削除
                </Button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 履歴一覧 */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-900">
          履歴一覧 ({filteredHistory.length}件)
        </h2>
        
        {filteredHistory.length === 0 ? (
          <div className="text-center py-6 text-gray-500">
            履歴がありません
          </div>
        ) : (
          <div className="space-y-3">
            {filteredHistory.map((item) => (
              <div
                key={item.id}
                className={cn(
                  "border border-gray-200/50 rounded-lg p-3 transition-all bg-white/90 backdrop-blur-sm",
                  selectedItems.includes(item.id)
                    ? "border-blue-500 bg-blue-50"
                    : "hover:border-gray-300"
                )}
              >
                <div className="flex items-start gap-3">
                  {/* チェックボックス */}
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item.id)}
                    onChange={() => handleSelectItem(item.id)}
                    className="mt-1"
                  />
                  
                  {/* サムネイル */}
                  <div className="flex-shrink-0">
                    <img
                      src={item.imageUrl}
                      alt={item.prompt}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  </div>
                  
                  {/* 情報 */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm">{getTypeIcon(item.type)}</span>
                          <span className="text-xs text-gray-500">
                            {getTypeLabel(item.type)}
                          </span>
                          <span className="text-xs text-gray-400">
                            {formatTimestamp(item.timestamp)}
                          </span>
                        </div>
                        
                        <p className="text-gray-900 font-medium mb-1 line-clamp-2 text-sm">
                          {item.prompt}
                        </p>
                        
                        <div className="text-xs text-gray-600">
                          設定: {Object.entries(item.settings)
                            .map(([key, value]) => `${key}: ${value}`)
                            .join(', ')}
                        </div>
                      </div>
                      
                      {/* アクションボタン */}
                      <div className="flex items-center gap-1 ml-3">
                        <Button
                          onClick={() => handleToggleFavorite(item.id)}
                          variant={item.isFavorite ? "primary" : "ghost"}
                          size="sm"
                        >
                          {item.isFavorite ? '❤️' : '🤍'}
                        </Button>
                        
                        <Button
                          onClick={() => {
                            const link = document.createElement('a');
                            link.href = item.imageUrl;
                            link.download = `bananano-${item.type}-${Date.now()}.png`;
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                          }}
                          variant="outline"
                          size="sm"
                        >
                          📥
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
