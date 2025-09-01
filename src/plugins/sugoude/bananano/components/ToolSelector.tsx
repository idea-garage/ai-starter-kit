import React, { useState } from 'react';
import { UniversalTool as UniversalToolType, ToolCategory } from '../types/universal-tool';
import { UNIVERSAL_TOOLS, getToolsByCategory } from '../config/universal-tools';

interface ToolSelectorProps {
  selectedTool: UniversalToolType;
  onToolSelect: (toolId: string) => void;
}

export const ToolSelector: React.FC<ToolSelectorProps> = ({
  selectedTool,
  onToolSelect
}) => {
  const [activeCategory, setActiveCategory] = useState<ToolCategory>('text');

  const categories = [
    { id: 'text' as ToolCategory, label: '📝 テキスト系', icon: '📝' },
    { id: 'image' as ToolCategory, label: '🖼️ 画像系', icon: '🖼️' },
    { id: 'management' as ToolCategory, label: '📚 管理', icon: '📚' }
  ];

  const toolsByCategory = getToolsByCategory(activeCategory);

  const handleCategoryChange = (category: ToolCategory) => {
    setActiveCategory(category);
    const firstTool = toolsByCategory[0];
    if (firstTool) {
      onToolSelect(firstTool.id);
    }
  };

  return (
    <div className="space-y-6">
      {/* カテゴリ選択 */}
      <div className="flex justify-center">
        <div className="inline-flex rounded-lg bg-gray-100 dark:bg-gray-700 p-1">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeCategory === category.id
                  ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* ツール選択 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {toolsByCategory.map((tool) => (
          <button
            key={tool.id}
            onClick={() => onToolSelect(tool.id)}
            className={`p-4 rounded-lg border transition-colors text-left ${
              selectedTool.id === tool.id
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <div className="flex items-center mb-2">
              <span className="text-2xl mr-3">{tool.icon}</span>
              <h3 className="font-semibold text-gray-900 dark:text-white">{tool.name}</h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {tool.description}
            </p>
          </button>
        ))}
      </div>

      {/* 選択されたツールの詳細 */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center mb-4">
          <span className="text-3xl mr-3">{selectedTool.icon}</span>
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{selectedTool.name}</h2>
            <p className="text-gray-600 dark:text-gray-400">{selectedTool.description}</p>
          </div>
        </div>
        
        {/* パラメーター概要 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {selectedTool.parameters.slice(0, 3).map((param) => (
            <div key={param.id} className="bg-white dark:bg-gray-700 rounded-lg p-3 border border-gray-200 dark:border-gray-600">
              <div className="text-sm font-medium text-gray-700 dark:text-gray-300">{param.name}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {param.type === 'slider' ? `${param.defaultValue}${param.unit || ''}` : param.defaultValue}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

