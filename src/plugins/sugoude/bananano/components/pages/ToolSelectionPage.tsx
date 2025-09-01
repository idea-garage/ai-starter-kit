import React, { useState } from 'react';
import { UniversalTool as UniversalToolType } from '../../types/universal-tool';
import { UNIVERSAL_TOOLS, getToolsByCategory, getToolsByTag, getAllTags } from '../../config/universal-tools';

interface ToolSelectionPageProps {
  onToolSelect: (tool: UniversalToolType) => void;
}

export const ToolSelectionPage: React.FC<ToolSelectionPageProps> = ({
  onToolSelect
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const categories = [
    { id: 'all', label: '🎨 すべて', icon: '🎨' },
    { id: 'ecommerce', label: '🛍️ Eコマース', icon: '🛍️' },
    { id: 'realestate', label: '🏠 不動産', icon: '🏠' },
    { id: 'food', label: '🍽️ フード', icon: '🍽️' },
    { id: 'marketing', label: '📱 マーケティング', icon: '📱' },
    { id: 'design', label: '🎨 デザイン', icon: '🎨' },
    { id: 'general', label: '🖼️ 汎用', icon: '🖼️' }
  ];

  const allTags = getAllTags();

  const filteredTools = React.useMemo(() => {
    let tools = activeCategory === 'all' 
      ? UNIVERSAL_TOOLS 
      : getToolsByCategory(activeCategory);

    if (selectedTags.length > 0) {
      tools = tools.filter(tool => 
        selectedTags.some(tag => tool.tags?.includes(tag))
      );
    }

    return tools;
  }, [activeCategory, selectedTags]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
  };

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  return (
    <div className="space-y-8">
      {/* ページタイトル */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">ツール選択</h2>
        <p className="text-gray-600">用途に合わせてツールを選択してください</p>
      </div>

      {/* カテゴリ選択 */}
      <div className="flex justify-center">
        <div className="inline-flex bg-gray-100 rounded-full p-1 border border-gray-200">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
              className={`relative group px-6 py-3 rounded-full font-medium transition-all duration-200 text-sm ${
                activeCategory === category.id
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-700'
              }`}
            >
              {activeCategory === category.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg blur-md opacity-20"></div>
              )}
              <span className="relative z-10">{category.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* タグフィルター */}
      <div className="space-y-3">
        <h4 className="text-lg font-medium text-gray-900">技術・機能タグ</h4>
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => handleTagToggle(tag)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                selectedTags.includes(tag)
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* ツール一覧 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTools.map((tool) => (
          <div
            key={tool.id}
            onClick={() => onToolSelect(tool)}
            className="group relative bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-blue-300 transition-all duration-300 cursor-pointer"
          >
            {/* グロー効果 */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="relative z-10">
              {/* ツールアイコンと名前 */}
              <div className="flex items-center mb-4">
                <span className="text-3xl mr-4">{tool.icon}</span>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{tool.name}</h3>
                  <p className="text-sm text-gray-600">{tool.description}</p>
                </div>
              </div>

              {/* タグ */}
              {tool.tags && tool.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-4">
                  {tool.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* パラメーター概要 */}
              <div className="space-y-2 mb-4">
                {tool.parameters.slice(0, 3).map((param) => (
                  <div key={param.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">{param.name}:</span>
                    <span className="font-medium text-gray-900">
                      {param.type === 'slider' ? `${param.defaultValue}${param.unit || ''}` : param.defaultValue}
                    </span>
                  </div>
                ))}
              </div>

              {/* 使用例 */}
              {tool.examples.length > 0 && (
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-xs text-gray-500 mb-2">使用例:</p>
                  <div className="flex items-center space-x-2">
                    {tool.examples.slice(0, 2).map((example) => (
                      <div key={example.id} className="flex items-center space-x-1">
                        <img
                          src={example.outputImage}
                          alt={example.title}
                          className="w-8 h-8 object-cover rounded"
                        />
                        <span className="text-xs text-gray-600">{example.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 選択インジケーター */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">→</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ヘルプテキスト */}
      <div className="text-center text-sm text-gray-500">
        <p>ツールを選択すると、入力・出力画面に移動します</p>
        <p>各ツールは異なるプロンプトテンプレートを使用して、最適な結果を生成します</p>
      </div>
    </div>
  );
};
