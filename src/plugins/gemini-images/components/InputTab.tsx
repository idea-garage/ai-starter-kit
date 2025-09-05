import React, { useState } from 'react';
import { UniversalTool as UniversalToolType } from '../types/universal-tool';
import { ParameterInput } from '../ParameterInput';
import { ImageUpload } from '../ImageUpload';
import { useGeminiImageTheme } from './GeminiImageThemeProvider';

interface InputTabProps {
  tool: UniversalToolType;
  prompt: string;
  setPrompt: (prompt: string) => void;
  parameters: Record<string, any>;
  setParameters: (parameters: Record<string, any>) => void;
  inputImage: string | null;
  setInputImage: (image: string | null) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  canGenerate: boolean;
}

export const InputTab: React.FC<InputTabProps> = ({
  tool,
  prompt,
  setPrompt,
  parameters,
  setParameters,
  inputImage,
  setInputImage,
  onGenerate,
  isGenerating,
  canGenerate
}) => {
  const theme = useGeminiImageTheme();

  const handleParameterChange = (paramId: string, value: any) => {
    setParameters(prev => ({
      ...prev,
      [paramId]: value
    }));
  };

  const handleImageUpload = (imageUrl: string) => {
    setInputImage(imageUrl);
  };

  return (
    <div className={`${theme.layout.spacing.lg}`}>
      {/* 画像アップロード（必要な場合） */}
      {tool.category === 'image' && (
        <div className={`${theme.layout.spacing.md}`}>
          <label className={`block ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} ${theme.colors.text.secondary}`}>
            画像アップロード
          </label>
          <ImageUpload
            onImageUpload={handleImageUpload}
            currentImage={inputImage}
          />
        </div>
      )}

      {/* プロンプト入力 */}
      <div className={`${theme.layout.spacing.md}`}>
        <label className={`block ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} ${theme.colors.text.secondary}`}>
          プロンプト
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={`例: ${tool.examples[0]?.prompt || 'プロンプトを入力してください'}`}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-${theme.colors.primary} focus:border-transparent resize-none ${theme.components.input.base}`}
          rows={4}
        />
        <p className={`${theme.typography.fontSize.sm} ${theme.colors.text.muted}`}>
          生成したい内容を詳しく説明してください
        </p>
      </div>

      {/* パラメーター設定 */}
      <div className={`${theme.layout.spacing.lg}`}>
        <h4 className={`${theme.typography.fontSize.lg} ${theme.typography.fontWeight.medium} ${theme.colors.text.primary}`}>設定</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tool.parameters.map((param) => (
            <ParameterInput
              key={param.id}
              parameter={param}
              value={parameters[param.id]}
              onChange={(value) => handleParameterChange(param.id, value)}
            />
          ))}
        </div>
      </div>

      {/* 生成ボタン */}
      <div className="flex justify-center">
        <button
          onClick={onGenerate}
          disabled={!canGenerate || isGenerating}
          className={`px-8 py-3 rounded-lg font-medium transition-all duration-300 ${
            canGenerate && !isGenerating
              ? `bg-gradient-to-r from-${theme.colors.primary} to-${theme.colors.accent} text-white hover:shadow-lg hover:shadow-${theme.colors.primary}/25`
              : `${theme.colors.background.tertiary} ${theme.colors.text.muted} cursor-not-allowed`
          }`}
        >
          {isGenerating ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              生成中...
            </div>
          ) : (
            <div className="flex items-center">
              <span className="mr-2">🚀</span>
              生成開始
            </div>
          )}
        </button>
      </div>

      {/* 例 */}
      {tool.examples.length > 0 && (
        <div className={`${theme.colors.background.tertiary} rounded-lg p-4`}>
          <h4 className={`${theme.typography.fontSize.lg} ${theme.typography.fontWeight.medium} ${theme.colors.text.primary} mb-3`}>使用例</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tool.examples.map((example) => (
              <div key={example.id} className={`${theme.components.card.base} p-3`}>
                <h5 className={`${theme.typography.fontWeight.medium} ${theme.colors.text.primary} mb-2`}>{example.title}</h5>
                <p className={`${theme.typography.fontSize.sm} ${theme.colors.text.muted} mb-2`}>{example.description}</p>
                {example.inputImage && (
                  <img
                    src={example.inputImage}
                    alt="入力例"
                    className="w-full h-20 object-cover rounded mb-2"
                  />
                )}
                <img
                  src={example.outputImage}
                  alt="出力例"
                  className="w-full h-20 object-cover rounded"
                />
                <button
                  onClick={() => {
                    setPrompt(example.prompt);
                    setParameters(example.parameters);
                  }}
                  className={`mt-2 ${theme.typography.fontSize.sm} text-${theme.colors.primary} hover:text-${theme.colors.primary}/80`}
                >
                  この例を使用
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

