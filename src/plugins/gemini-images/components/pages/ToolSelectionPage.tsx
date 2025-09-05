import React, { useState } from 'react';
import { UniversalTool as UniversalToolType } from '../../types/universal-tool';
import { UNIVERSAL_TOOLS, getToolsByCategory, getToolsByTag, getAllTags } from '../../config/universal-tools';
import { useGeminiImageTheme } from '../GeminiImageThemeProvider';

interface ToolSelectionPageProps {
  onToolSelect: (tool: UniversalToolType) => void;
}

export const ToolSelectionPage: React.FC<ToolSelectionPageProps> = ({
  onToolSelect
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const theme = useGeminiImageTheme();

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
    <div className={`${theme.layout.spacing.xl}`}>
      {/* ページタイトル */}
      <div className="text-center">
        <h2 className={`${theme.typography.fontSize['3xl']} ${theme.typography.fontWeight.bold} ${theme.colors.text.primary} mb-2`}>ツール選択</h2>
        <p className={`${theme.colors.text.muted}`}>用途に合わせてツールを選択してください</p>
      </div>

      {/* カテゴリ選択 */}
      <div className="w-full">
        <div className="overflow-x-auto scrollbar-hide">
          <div className={`inline-flex ${theme.colors.background.tertiary} rounded-full p-1 border ${theme.colors.border.primary} min-w-max`}>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`relative group px-6 py-3 rounded-full font-medium transition-all duration-200 ${theme.typography.fontSize.sm} whitespace-nowrap ${
                  activeCategory === category.id
                    ? `${theme.colors.background.secondary} ${theme.colors.text.primary} shadow-sm`
                    : `${theme.colors.text.muted} hover:${theme.colors.text.secondary}`
                }`}
              >
                {activeCategory === category.id && (
                  <div className={`absolute inset-0 bg-gradient-to-r from-${theme.colors.primary} to-${theme.colors.accent} rounded-lg blur-md opacity-20`}></div>
                )}
                <span className="relative z-10">{category.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* タグフィルター */}
      <div className={`${theme.layout.spacing.md}`}>
        <h4 className={`${theme.typography.fontSize.lg} ${theme.typography.fontWeight.medium} ${theme.colors.text.primary}`}>技術・機能タグ</h4>
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => handleTagToggle(tag)}
              className={`px-3 py-1 rounded-full ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} transition-colors ${
                selectedTags.includes(tag)
                  ? `bg-${theme.colors.primary} text-white`
                  : `${theme.colors.background.secondary} ${theme.colors.text.secondary} hover:${theme.colors.background.tertiary}`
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
            className={`group relative ${theme.components.card.base} ${theme.layout.padding.section} hover:shadow-lg hover:border-${theme.colors.primary} transition-all duration-300 cursor-pointer`}
          >
            {/* グロー効果 */}
            <div className={`absolute inset-0 bg-gradient-to-r from-${theme.colors.primary}/10 to-${theme.colors.accent}/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
            
            <div className="relative z-10">
              {/* ツールアイコンと名前 */}
              <div className="flex items-center mb-4">
                <span className="text-3xl mr-4">{tool.icon}</span>
                <div>
                  <h3 className={`${theme.typography.fontSize.xl} ${theme.typography.fontWeight.semibold} ${theme.colors.text.primary}`}>{tool.name}</h3>
                  <p className={`${theme.typography.fontSize.sm} ${theme.colors.text.muted}`}>{tool.description}</p>
                </div>
              </div>

              {/* タグ */}
              {tool.tags && tool.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-4">
                  {tool.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-2 py-1 ${theme.colors.background.tertiary} ${theme.colors.text.muted} ${theme.typography.fontSize.xs} rounded-full`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* パラメーター概要 */}
              <div className={`${theme.layout.spacing.sm} mb-4`}>
                {tool.parameters.slice(0, 3).map((param) => (
                  <div key={param.id} className="flex justify-between text-sm">
                    <span className={`${theme.colors.text.muted}`}>{param.name}:</span>
                    <span className={`${theme.typography.fontWeight.medium} ${theme.colors.text.primary}`}>
                      {param.type === 'slider' ? `${param.defaultValue}${param.unit || ''}` : param.defaultValue}
                    </span>
                  </div>
                ))}
              </div>

              {/* 使用例 */}
              {tool.examples.length > 0 && (
                <div className={`border-t ${theme.colors.border.primary} pt-4`}>
                  <p className={`${theme.typography.fontSize.xs} ${theme.colors.text.muted} mb-2`}>使用例:</p>
                  <div className="flex items-center space-x-2">
                    {tool.examples.slice(0, 2).map((example) => (
                      <div key={example.id} className="flex items-center space-x-1">
                        <img
                          src={example.outputImage}
                          alt={example.title}
                          className="w-8 h-8 object-cover rounded"
                        />
                        <span className={`${theme.typography.fontSize.xs} ${theme.colors.text.muted}`}>{example.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 選択インジケーター */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className={`w-6 h-6 bg-${theme.colors.primary} rounded-full flex items-center justify-center`}>
                  <span className="text-white text-xs">→</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ヘルプテキスト */}
      <div className={`text-center ${theme.typography.fontSize.sm} ${theme.colors.text.muted}`}>
        <p>ツールを選択すると、入力・出力画面に移動します</p>
        <p>各ツールは異なるプロンプトテンプレートを使用して、最適な結果を生成します</p>
      </div>
    </div>
  );
};
