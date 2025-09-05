import React, { useState } from 'react';
import { UniversalTool as UniversalToolType, GenerationResult } from '../../types/universal-tool';
import { ParameterInput } from '../ParameterInput';
import { ImageUpload } from '../ImageUpload';
import { ImageGenerationService } from '../../services/image-generation.service';
import { useGeminiImageTheme } from '../GeminiImageThemeProvider';

interface InputOutputPageProps {
  tool: UniversalToolType;
  onGenerationComplete: (result: GenerationResult) => void;
  onNavigateToHistory: () => void;
  onNavigateToToolSelection: () => void;
}

type Tab = 'input' | 'output';

export const InputOutputPage: React.FC<InputOutputPageProps> = ({
  tool,
  onGenerationComplete,
  onNavigateToHistory,
  onNavigateToToolSelection
}) => {
  const [activeTab, setActiveTab] = useState<Tab>('input');
  const [inputImage, setInputImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [parameters, setParameters] = useState<Record<string, any>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentResult, setCurrentResult] = useState<GenerationResult | null>(null);
  const theme = useGeminiImageTheme();

  // パラメーターの初期化
  React.useEffect(() => {
    const initialParams: Record<string, any> = {};
    tool.parameters.forEach(param => {
      initialParams[param.id] = param.defaultValue;
    });
    setParameters(initialParams);
  }, [tool]);

  const handleParameterChange = (paramId: string, value: any) => {
    setParameters(prev => ({
      ...prev,
      [paramId]: value
    }));
  };

  const handleImageUpload = (imageUrl: string) => {
    setInputImage(imageUrl);
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    
    try {
      // ツールの設定に基づいてプロンプトを構築
      const enhancedPrompt = buildEnhancedPrompt(prompt, tool, parameters);
      
      // 統合画像生成APIを呼び出し（プロンプト強化 + 画像生成）
      const response = await ImageGenerationService.generateImage({
        prompt: enhancedPrompt,
        mode: getToolMode(tool.id),
        style: parameters.style || '自然',
        quality: parameters.quality || '標準',
        aspectRatio: parameters.size || '1024x1024',
        mood: parameters.mood,
        negativePrompt: parameters.negativePrompt,
        generateImage: true,
        enablePromptEnhancement: true,
        images: inputImage ? [inputImage] : undefined
      });

      if (response.success && response.generatedImage) {
        const generationResult: GenerationResult = {
          id: `gen-${Date.now()}`,
          toolId: tool.id,
          inputImage: inputImage || undefined,
          outputImage: `data:image/jpeg;base64,${response.generatedImage}`,
          prompt: response.enhancedPrompt || enhancedPrompt,
          parameters,
          timestamp: new Date(),
          isFavorite: false
        };
        
        setCurrentResult(generationResult);
        onGenerationComplete(generationResult);
        setActiveTab('output');
      } else {
        throw new Error(response.error || '画像生成に失敗しました');
      }
    } catch (error) {
      console.error('生成エラー:', error);
      const errorMessage = error instanceof Error ? error.message : '画像生成に失敗しました';
      alert(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!currentResult) return;
    
    const link = document.createElement('a');
    link.href = currentResult.outputImage;
    link.download = `bananano-generated-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleRegenerate = () => {
    setActiveTab('input');
  };

  // ツールIDをモードに変換する関数
  const getToolMode = (toolId: string): 'text-to-image' | 'image-edit' | 'style-transfer' | 'iterative-edit' | 'text-render' => {
    switch (toolId) {
      case 'product-background-synthesis':
      case 'virtual-fitting':
      case 'food-background':
      case 'sns-optimization':
        return 'image-edit';
      case 'style-transfer':
        return 'style-transfer';
      case 'iterative-edit':
        return 'iterative-edit';
      case 'text-render':
        return 'text-render';
      default:
        return 'text-to-image';
    }
  };

  // ツールの設定に基づいてプロンプトを構築する関数
  const buildEnhancedPrompt = (basePrompt: string, tool: UniversalToolType, params: Record<string, any>) => {
    let enhancedPrompt = basePrompt;
    
    // ツール固有の設定をプロンプトに追加
    switch (tool.id) {
      case 'product-background-synthesis':
        enhancedPrompt += `、商品背景合成、強度${params.intensity || 70}%、背景${params.background || '自然風景'}、照明${params.lighting || '自然光'}`;
        break;
      case 'virtual-fitting':
        enhancedPrompt += `、仮想試着、強度${params.intensity || 80}%、服装${params.clothing || 'カジュアル'}、季節${params.season || '春夏'}`;
        break;
      case 'room-layout':
        enhancedPrompt += `、部屋レイアウト、強度${params.intensity || 75}%、家具スタイル${params['furniture-style'] || 'モダン'}、季節${params.season || '春夏'}`;
        break;
      case 'food-background':
        enhancedPrompt += `、食品背景、強度${params.intensity || 70}%、設定${params.setting || 'レストラン'}、季節${params.season || '春夏'}`;
        break;
      case 'sns-optimization':
        enhancedPrompt += `、SNS最適化、プラットフォーム${params.platform || 'Instagram'}、サイズ${params.size || '1:1'}、スタイル${params.style || 'モダン'}`;
        break;
      case 'logo-generation':
        enhancedPrompt += `、ロゴ生成、ブランド名${params['brand-name'] || 'Bananano AI'}、業界${params.industry || 'テクノロジー'}、スタイル${params.style || 'モダン'}`;
        break;
    }
    
    return enhancedPrompt;
  };

  const canGenerate = prompt.trim().length > 0;

  return (
    <div className="space-y-6">
      {/* ツール情報ヘッダー */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-4 sm:p-6 text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="text-2xl sm:text-3xl">{tool.icon}</span>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">{tool.name}</h2>
              <p className="text-blue-100 text-sm sm:text-base">{tool.description}</p>
            </div>
          </div>
          <button
            onClick={onNavigateToToolSelection}
            className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors text-sm sm:text-base w-full sm:w-auto"
          >
            🔄 ツール変更
          </button>
        </div>
      </div>

      {/* タブ切り替え */}
      <div className={`${theme.components.card.base}`}>
        <div className={`flex border-b ${theme.colors.border.primary}`}>
          <button
            onClick={() => setActiveTab('input')}
            className={`flex-1 px-6 py-4 font-medium transition-all duration-300 ${theme.typography.fontSize.sm} border-b-2 ${
              activeTab === 'input'
                ? `text-${theme.colors.primary} border-${theme.colors.primary} ${theme.colors.background.tertiary}`
                : `${theme.colors.text.muted} border-transparent hover:${theme.colors.text.secondary} hover:${theme.colors.background.tertiary}`
            }`}
          >
            📝 入力
          </button>
          <button
            onClick={() => setActiveTab('output')}
            className={`flex-1 px-6 py-4 font-medium transition-all duration-300 ${theme.typography.fontSize.sm} border-b-2 ${
              activeTab === 'output'
                ? `text-${theme.colors.secondary} border-${theme.colors.secondary} ${theme.colors.background.tertiary}`
                : `${theme.colors.text.muted} border-transparent hover:${theme.colors.text.secondary} hover:${theme.colors.background.tertiary}`
            }`}
          >
            ✨ 出力
          </button>
        </div>

        {/* タブコンテンツ */}
        <div className={`${theme.layout.padding.section}`}>
          {activeTab === 'input' ? (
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
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  rows={4}
                />
                <p className={`${theme.typography.fontSize.sm} ${theme.colors.text.muted}`}>
                  生成したい内容を詳しく説明してください
                </p>
              </div>

              {/* パラメーター設定 */}
              <div className={`${theme.layout.spacing.lg}`}>
                <h4 className={`${theme.typography.fontSize.lg} ${theme.typography.fontWeight.medium} ${theme.colors.text.primary}`}>設定</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
              <div className="flex justify-center pt-4">
                <button
                  onClick={handleGenerate}
                  disabled={!canGenerate || isGenerating}
                  className={`px-8 py-4 rounded-lg font-medium transition-all duration-300 ${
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

              {/* 使用例 */}
              {tool.examples.length > 0 && (
                <div className={`${theme.colors.background.tertiary} rounded-lg p-4`}>
                  <h4 className={`${theme.typography.fontSize.lg} ${theme.typography.fontWeight.medium} ${theme.colors.text.primary} mb-3`}>使用例</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {tool.examples.map((example) => (
                      <div key={example.id} className={`${theme.components.card.base} p-3`}>
                        <h5 className={`${theme.typography.fontWeight.medium} ${theme.colors.text.primary} mb-2 text-sm sm:text-base`}>{example.title}</h5>
                        <p className={`${theme.typography.fontSize.sm} ${theme.colors.text.muted} mb-2`}>{example.description}</p>
                        {example.inputImage && (
                          <img
                            src={example.inputImage}
                            alt="入力例"
                            className="w-full h-16 sm:h-20 object-cover rounded mb-2"
                          />
                        )}
                        <img
                          src={example.outputImage}
                          alt="出力例"
                          className="w-full h-16 sm:h-20 object-cover rounded"
                        />
                        <button
                          onClick={() => {
                            setPrompt(example.prompt);
                            setParameters(example.parameters);
                          }}
                          className={`mt-2 ${theme.typography.fontSize.sm} text-${theme.colors.primary} hover:text-${theme.colors.primary}/80 w-full sm:w-auto`}
                        >
                          📝 この例を使用
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {currentResult ? (
                <>
                  {/* 生成完了メッセージ */}
                  <div className={`bg-${theme.colors.status.success}/10 rounded-lg p-4 border border-${theme.colors.status.success}/20`}>
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">✨</span>
                      <div>
                        <h3 className={`${theme.typography.fontSize.lg} ${theme.typography.fontWeight.semibold} text-${theme.colors.status.success}`}>
                          生成完了！
                        </h3>
                        <p className={`text-${theme.colors.status.success}/80 ${theme.typography.fontSize.sm}`}>
                          {new Date(currentResult.timestamp).toLocaleString('ja-JP')}に生成されました
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 画像比較 */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                    {/* 入力画像 */}
                    {currentResult.inputImage && (
                      <div className={`${theme.layout.spacing.md}`}>
                        <h4 className={`${theme.typography.fontSize.lg} ${theme.typography.fontWeight.medium} ${theme.colors.text.primary}`}>入力画像</h4>
                        <img
                          src={currentResult.inputImage}
                          alt="入力画像"
                          className={`w-full h-48 sm:h-64 object-cover rounded-lg border ${theme.colors.border.primary}`}
                        />
                      </div>
                    )}

                    {/* 生成画像 */}
                    <div className={`${theme.layout.spacing.md}`}>
                      <h4 className={`${theme.typography.fontSize.lg} ${theme.typography.fontWeight.medium} ${theme.colors.text.primary}`}>生成画像</h4>
                      <img
                        src={currentResult.outputImage}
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
                          {currentResult.prompt}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          パラメーター
                        </label>
                        <div className="bg-white p-3 rounded border text-sm text-gray-900">
                          {Object.entries(currentResult.parameters).map(([key, value]) => (
                            <div key={key} className="flex justify-between">
                              <span className="text-gray-600">{key}:</span>
                              <span className="font-medium">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* アクションボタン */}
                  <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center">
                    <button
                      onClick={handleDownload}
                      className="px-4 sm:px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center w-full sm:w-auto"
                    >
                      <span className="mr-2">💾</span>
                      ダウンロード
                    </button>
                    
                    <button
                      onClick={handleRegenerate}
                      className="px-4 sm:px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center w-full sm:w-auto"
                    >
                      <span className="mr-2">🔄</span>
                      再生成
                    </button>
                    
                    <button
                      onClick={onNavigateToHistory}
                      className="px-4 sm:px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center w-full sm:w-auto"
                    >
                      <span className="mr-2">📚</span>
                      履歴管理
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="text-4xl mb-4">✨</div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    生成結果がありません
                  </h3>
                  <p className="text-gray-500">
                    入力タブで画像を生成してください
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
