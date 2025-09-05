import React, { useState } from 'react';
import { UniversalTool as UniversalToolType, ToolCategory } from '../types/universal-tool';
import { UNIVERSAL_TOOLS, getToolsByCategory } from '../config/universal-tools';
import { useGeminiImageTheme } from './GeminiImageThemeProvider';

interface ToolSelectorProps {
  selectedTool: UniversalToolType;
  onToolSelect: (toolId: string) => void;
}

export const ToolSelector: React.FC<ToolSelectorProps> = ({
  selectedTool,
  onToolSelect
}) => {
  const [activeCategory, setActiveCategory] = useState<ToolCategory>('text');
  const theme = useGeminiImageTheme();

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
    <div className={`${theme.layout.spacing.lg}`}>
      {/* カテゴリ選択 */}
      <div className="flex justify-center">
        <div className={`inline-flex rounded-lg ${theme.colors.background.tertiary} p-1`}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
              className={`px-4 py-2 ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} rounded-md transition-colors ${
                activeCategory === category.id
                  ? `${theme.colors.background.secondary} ${theme.colors.text.primary} shadow-sm`
                  : `${theme.colors.text.muted} hover:${theme.colors.text.primary}`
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
                ? `border-${theme.colors.primary} ${theme.components.card.elevated}`
                : `${theme.components.card.base} hover:${theme.colors.background.tertiary}`
            }`}
          >
            <div className="flex items-center mb-2">
              <span className="text-2xl mr-3">{tool.icon}</span>
              <h3 className={`${theme.typography.fontWeight.semibold} ${theme.colors.text.primary}`}>{tool.name}</h3>
            </div>
            <p className={`${theme.typography.fontSize.sm} ${theme.colors.text.muted}`}>
              {tool.description}
            </p>
          </button>
        ))}
      </div>

      {/* 選択されたツールの詳細 */}
      <div className={`${theme.components.card.base} ${theme.layout.padding.section}`}>
        <div className="flex items-center mb-4">
          <span className="text-3xl mr-3">{selectedTool.icon}</span>
          <div>
            <h2 className={`${theme.typography.fontSize.xl} ${theme.typography.fontWeight.bold} ${theme.colors.text.primary}`}>{selectedTool.name}</h2>
            <p className={`${theme.colors.text.muted}`}>{selectedTool.description}</p>
          </div>
        </div>
        
        {/* パラメーター概要 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {selectedTool.parameters.slice(0, 3).map((param) => (
            <div key={param.id} className={`${theme.components.card.base} ${theme.layout.padding.component}`}>
              <div className={`${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} ${theme.colors.text.secondary}`}>{param.name}</div>
              <div className={`${theme.typography.fontSize.sm} ${theme.colors.text.muted}`}>
                {param.type === 'slider' ? `${param.defaultValue}${param.unit || ''}` : param.defaultValue}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

