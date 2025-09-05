import React, { useState, useEffect } from 'react';
import { ImageGenerationService } from '../../services/image-generation.service';
import { GenerationResult } from '../../types/universal-tool';
import { useGeminiImageTheme } from './GeminiImageThemeProvider';

interface TextToImageGeneratorProps {
  onGenerationComplete: (result: GenerationResult) => void;
}

export const TextToImageGenerator: React.FC<TextToImageGeneratorProps> = ({
  onGenerationComplete
}) => {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('自然');
  const [quality, setQuality] = useState('標準');
  const [size, setSize] = useState('1024x1024');
  const [mood, setMood] = useState('明るい');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentResult, setCurrentResult] = useState<GenerationResult | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [generationHistory, setGenerationHistory] = useState<GenerationResult[]>([]);
  const theme = useGeminiImageTheme();

  const styleOptions = ['自然', 'アート', 'フォトリアル', 'アニメ', '油絵風', '水彩画風', 'デジタルアート', 'スケッチ'];
  const qualityOptions = ['標準', '高品質', '超高品質', '詳細', 'シャープ', '美麗'];
  const sizeOptions = ['512x512', '768x768', '1024x1024', '1024x768', '768x1024', '1280x720', '1920x1080'];
  const moodOptions = ['明るい', '暗い', '神秘的', '温かい', '冷たい', '幻想的', 'リアル', 'ドラマチック'];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    
    try {
      const response = await ImageGenerationService.generateImage({
        prompt,
        mode: 'text-to-image',
        style,
        quality,
        aspectRatio: size,
        mood,
        generateImage: true,
        enablePromptEnhancement: true
      });

      if (response.success && response.generatedImage) {
        const generationResult: GenerationResult = {
          id: `gen-${Date.now()}`,
          toolId: 'text-to-image',
          outputImage: `data:image/jpeg;base64,${response.generatedImage}`,
          prompt: response.enhancedPrompt || prompt,
          parameters: { style, quality, size, mood },
          timestamp: new Date(),
          isFavorite: false
        };
        
        setCurrentResult(generationResult);
        setGenerationHistory(prev => [generationResult, ...prev]);
        onGenerationComplete(generationResult);
      } else {
        throw new Error(response.error || '画像生成に失敗しました');
      }
    } catch (error) {
      console.error('生成エラー:', error);
      alert(error instanceof Error ? error.message : '画像生成に失敗しました');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!currentResult) return;
    
    const link = document.createElement('a');
    link.href = currentResult.outputImage;
    link.download = `text-to-image-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`${theme.layout.spacing.lg}`}>
      {/* プロンプト入力 */}
      <div className={`${theme.layout.spacing.lg}`}>
        <h2 className={`${theme.typography.fontSize.xl} ${theme.typography.fontWeight.semibold} ${theme.colors.text.primary}`}>プロンプト入力</h2>
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="例: 光るキノコと幻想的な照明がある魔法の森"
            className="h-24 w-full rounded-lg border border-gray-300 dark:border-gray-600 p-3 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-blue-500 focus:outline-none text-sm bg-white dark:bg-gray-800"
          />
          <div className="text-right text-xs text-gray-500 dark:text-gray-400 mt-1">
            {prompt.length}/1000
          </div>
        </div>
      </div>

      {/* 生成設定 */}
      <div className={`border border-gray-200/50 dark:border-gray-600/50 rounded-xl overflow-hidden`}>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="w-full px-4 py-3 bg-gray-50/80 dark:bg-gray-800/80 hover:bg-gray-100/80 dark:hover:bg-gray-700/80 transition-colors duration-200 flex items-center justify-between text-left"
        >
          <span className={`font-medium ${theme.colors.text.primary}`}>生成設定</span>
          <svg
            className={`w-5 h-5 text-gray-500 dark:text-gray-400 transition-transform duration-200 ${
              showSettings ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {showSettings && (
          <div className={`p-4 ${theme.colors.background.secondary}`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className={`block ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} ${theme.colors.text.secondary} mb-2`}>
                  スタイル
                </label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  {styleOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className={`block ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} ${theme.colors.text.secondary} mb-2`}>
                  品質
                </label>
                <select
                  value={quality}
                  onChange={(e) => setQuality(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  {qualityOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className={`block ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} ${theme.colors.text.secondary} mb-2`}>
                  サイズ
                </label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  {sizeOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className={`block ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} ${theme.colors.text.secondary} mb-2`}>
                  ムード
                </label>
                <select
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  {moodOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 生成ボタン */}
      <div className="flex justify-center">
        <button
          onClick={handleGenerate}
          disabled={!prompt.trim() || isGenerating}
          className={`px-8 py-4 rounded-lg font-medium transition-all duration-300 ${
            prompt.trim() && !isGenerating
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

      {/* 生成結果 */}
      {currentResult && (
        <div className={`${theme.layout.spacing.lg}`}>
          <h2 className={`${theme.typography.fontSize.xl} ${theme.typography.fontWeight.semibold} ${theme.colors.text.primary}`}>生成結果</h2>
          <div className={`${theme.components.card.base} p-4`}>
            <img
              src={currentResult.outputImage}
              alt="生成画像"
              className="w-full rounded-lg shadow-lg"
            />
            <div className="mt-4 flex gap-2">
              <button
                onClick={handleDownload}
                className={`px-4 py-2 ${theme.components.button.primary} text-sm`}
              >
                💾 ダウンロード
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 生成履歴 */}
      {generationHistory.length > 0 && (
        <div className={`${theme.layout.spacing.lg}`}>
          <h2 className={`${theme.typography.fontSize.xl} ${theme.typography.fontWeight.semibold} ${theme.colors.text.primary}`}>生成履歴</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {generationHistory.map((result) => (
              <div key={result.id} className={`${theme.components.card.base} p-3`}>
                <img
                  src={result.outputImage}
                  alt="履歴画像"
                  className="w-full h-24 sm:h-32 object-cover rounded-lg mb-2"
                />
                <p className={`${theme.typography.fontSize.sm} ${theme.colors.text.muted} truncate`}>
                  {result.prompt}
                </p>
                <p className={`${theme.typography.fontSize.xs} ${theme.colors.text.muted}`}>
                  {new Date(result.timestamp).toLocaleString('ja-JP')}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
