import React from 'react';
import { GenerationResult } from '../../types/universal-tool';
import { useGeminiImageTheme } from '../GeminiImageThemeProvider';

interface OutputTabProps {
  result: GenerationResult;
  onDownload: () => void;
  onRegenerate: () => void;
  onNavigateToHistory: () => void;
}

export const OutputTab: React.FC<OutputTabProps> = ({
  result,
  onDownload,
  onRegenerate,
  onNavigateToHistory
}) => {
  const theme = useGeminiImageTheme();

  return (
    <div className={`${theme.layout.spacing.lg}`}>
      {/* 生成完了メッセージ */}
      <div className={`bg-${theme.colors.status.success}/10 rounded-lg p-4 border border-${theme.colors.status.success}/20`}>
        <div className="flex items-center">
          <span className="text-2xl mr-3">✨</span>
          <div>
            <h3 className={`${theme.typography.fontSize.lg} ${theme.typography.fontWeight.semibold} text-${theme.colors.status.success}`}>
              生成完了！
            </h3>
            <p className={`text-${theme.colors.status.success}/80 ${theme.typography.fontSize.sm}`}>
              {new Date(result.timestamp).toLocaleString('ja-JP')}に生成されました
            </p>
          </div>
        </div>
      </div>

      {/* 画像比較 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* 入力画像 */}
        {result.inputImage && (
          <div className={`${theme.layout.spacing.md}`}>
            <h4 className={`${theme.typography.fontSize.lg} ${theme.typography.fontWeight.medium} ${theme.colors.text.primary}`}>入力画像</h4>
            <img
              src={result.inputImage}
              alt="入力画像"
              className={`w-full h-48 sm:h-64 object-cover rounded-lg border ${theme.colors.border.primary}`}
            />
          </div>
        )}

        {/* 生成画像 */}
        <div className={`${theme.layout.spacing.md}`}>
          <h4 className={`${theme.typography.fontSize.lg} ${theme.typography.fontWeight.medium} ${theme.colors.text.primary}`}>生成画像</h4>
          <img
            src={result.outputImage}
            alt="生成画像"
            className={`w-full h-48 sm:h-64 object-cover rounded-lg border ${theme.colors.border.primary} shadow-lg`}
          />
        </div>
      </div>

      {/* 生成情報 */}
      <div className={`${theme.colors.background.tertiary} rounded-lg p-4`}>
        <h4 className={`${theme.typography.fontSize.lg} ${theme.typography.fontWeight.medium} ${theme.colors.text.primary} mb-3`}>生成情報</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={`block ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} ${theme.colors.text.secondary} mb-1`}>
              プロンプト
            </label>
            <p className={`${theme.typography.fontSize.sm} ${theme.colors.text.primary} ${theme.components.card.base} p-3`}>
              {result.prompt}
            </p>
          </div>
          <div>
            <label className={`block ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} ${theme.colors.text.secondary} mb-1`}>
              パラメーター
            </label>
            <div className={`${theme.components.card.base} p-3 ${theme.typography.fontSize.sm} ${theme.colors.text.primary}`}>
              {Object.entries(result.parameters).map(([key, value]) => (
                <div key={key} className="flex justify-between">
                  <span className={`${theme.colors.text.muted}`}>{key}:</span>
                  <span className={`${theme.typography.fontWeight.medium}`}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* アクションボタン */}
      <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center">
        <button
          onClick={onDownload}
          className={`px-4 sm:px-6 py-3 ${theme.components.button.primary} flex items-center justify-center w-full sm:w-auto`}
        >
          <span className="mr-2">💾</span>
          ダウンロード
        </button>
        
        <button
          onClick={onRegenerate}
          className={`px-4 sm:px-6 py-3 ${theme.components.button.secondary} flex items-center justify-center w-full sm:w-auto`}
        >
          <span className="mr-2">🔄</span>
          再生成
        </button>
        
        <button
          onClick={onNavigateToHistory}
          className={`px-4 sm:px-6 py-3 ${theme.components.button.outline} flex items-center justify-center w-full sm:w-auto`}
        >
          <span className="mr-2">📚</span>
          履歴管理
        </button>
      </div>
    </div>
  );
};

