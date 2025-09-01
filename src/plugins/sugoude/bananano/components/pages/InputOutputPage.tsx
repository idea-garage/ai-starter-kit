import React, { useState } from 'react';
import { UniversalTool as UniversalToolType, GenerationResult } from '../../types/universal-tool';
import { ParameterInput } from '../ParameterInput';
import { ImageUpload } from '../ImageUpload';
import { ImageGenerationService } from '../../services/image-generation.service';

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
      let response;
      let processedInputImage = inputImage;

      // 画像の前処理
      if (inputImage && ImageGenerationService.validateBase64Image(inputImage)) {
        processedInputImage = await ImageGenerationService.preprocessImage(inputImage);
      }

      // ツールに応じて適切なAPIを呼び出し
      switch (tool.id) {
        case 'product-background-synthesis':
          response = await ImageGenerationService.generateProductBackgroundSynthesis(
            prompt,
            processedInputImage!,
            parameters.intensity || 70,
            parameters.background || '自然風景',
            parameters.lighting || '自然光'
          );
          break;

        case 'virtual-fitting':
          response = await ImageGenerationService.generateVirtualFitting(
            prompt,
            processedInputImage!,
            parameters.intensity || 80,
            parameters.clothing || 'カジュアル',
            parameters.season || '春夏'
          );
          break;

        case 'room-layout':
          response = await ImageGenerationService.generateRoomLayout(
            prompt,
            parameters.intensity || 75,
            parameters['furniture-style'] || 'モダン',
            parameters.season || '春夏'
          );
          break;

        case 'food-background':
          response = await ImageGenerationService.generateFoodBackground(
            prompt,
            processedInputImage!,
            parameters.intensity || 70,
            parameters.setting || 'レストラン',
            parameters.season || '春夏'
          );
          break;

        case 'sns-optimization':
          response = await ImageGenerationService.generateSNSOptimization(
            prompt,
            processedInputImage!,
            parameters.platform || 'Instagram',
            parameters.size || '1:1',
            parameters.style || 'モダン'
          );
          break;

        case 'logo-generation':
          response = await ImageGenerationService.generateLogo(
            prompt,
            parameters['brand-name'] || 'Bananano AI',
            parameters.industry || 'テクノロジー',
            parameters.style || 'モダン'
          );
          break;

        case 'general-image-generation':
        default:
          response = await ImageGenerationService.generateGeneralImage(
            prompt,
            parameters.style || '自然',
            parameters.quality || '標準',
            parameters.size || '1024x1024'
          );
          break;
      }

      if (response.success && response.generatedImage) {
        const generationResult: GenerationResult = {
          id: `gen-${Date.now()}`,
          toolId: tool.id,
          inputImage: inputImage || undefined,
          outputImage: `data:image/jpeg;base64,${response.generatedImage}`,
          prompt: response.enhancedPrompt || prompt,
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
      const errorMessage = ImageGenerationService.handleError(error);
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

  const canGenerate = prompt.trim().length > 0;

  return (
    <div className="space-y-6">
      {/* ツール情報ヘッダー */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-3xl mr-4">{tool.icon}</span>
            <div>
              <h2 className="text-2xl font-bold">{tool.name}</h2>
              <p className="text-blue-100">{tool.description}</p>
            </div>
          </div>
          <button
            onClick={onNavigateToToolSelection}
            className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
          >
            ツール変更
          </button>
        </div>
      </div>

      {/* タブ切り替え */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('input')}
            className={`flex-1 px-6 py-4 font-medium transition-all duration-300 text-sm border-b-2 ${
              activeTab === 'input'
                ? 'text-blue-600 border-blue-600 bg-blue-50'
                : 'text-gray-500 border-transparent hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            📝 入力
          </button>
          <button
            onClick={() => setActiveTab('output')}
            className={`flex-1 px-6 py-4 font-medium transition-all duration-300 text-sm border-b-2 ${
              activeTab === 'output'
                ? 'text-green-600 border-green-600 bg-green-50'
                : 'text-gray-500 border-transparent hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            ✨ 出力
          </button>
        </div>

        {/* タブコンテンツ */}
        <div className="p-6">
          {activeTab === 'input' ? (
            <div className="space-y-6">
              {/* 画像アップロード（必要な場合） */}
              {tool.category === 'image' && (
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-gray-700">
                    画像アップロード
                  </label>
                  <ImageUpload
                    onImageUpload={handleImageUpload}
                    currentImage={inputImage}
                  />
                </div>
              )}

              {/* プロンプト入力 */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">
                  プロンプト
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={`例: ${tool.examples[0]?.prompt || 'プロンプトを入力してください'}`}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={4}
                />
                <p className="text-sm text-gray-500">
                  生成したい内容を詳しく説明してください
                </p>
              </div>

              {/* パラメーター設定 */}
              <div className="space-y-4">
                <h4 className="text-lg font-medium text-gray-900">設定</h4>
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
              <div className="flex justify-center pt-4">
                <button
                  onClick={handleGenerate}
                  disabled={!canGenerate || isGenerating}
                  className={`px-8 py-4 rounded-lg font-medium transition-all duration-300 ${
                    canGenerate && !isGenerating
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/25'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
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
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-gray-900 mb-3">使用例</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tool.examples.map((example) => (
                      <div key={example.id} className="bg-white rounded-lg p-3 border border-gray-200">
                        <h5 className="font-medium text-gray-900 mb-2">{example.title}</h5>
                        <p className="text-sm text-gray-600 mb-2">{example.description}</p>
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
                          className="mt-2 text-sm text-blue-600 hover:text-blue-800"
                        >
                          この例を使用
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
                  <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">✨</span>
                      <div>
                        <h3 className="text-lg font-semibold text-green-900">
                          生成完了！
                        </h3>
                        <p className="text-green-700 text-sm">
                          {new Date(currentResult.timestamp).toLocaleString('ja-JP')}に生成されました
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 画像比較 */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* 入力画像 */}
                    {currentResult.inputImage && (
                      <div className="space-y-3">
                        <h4 className="text-lg font-medium text-gray-900">入力画像</h4>
                        <img
                          src={currentResult.inputImage}
                          alt="入力画像"
                          className="w-full h-64 object-cover rounded-lg border border-gray-200"
                        />
                      </div>
                    )}

                    {/* 生成画像 */}
                    <div className="space-y-3">
                      <h4 className="text-lg font-medium text-gray-900">生成画像</h4>
                      <img
                        src={currentResult.outputImage}
                        alt="生成画像"
                        className="w-full h-64 object-cover rounded-lg border border-gray-200 shadow-lg"
                      />
                    </div>
                  </div>

                  {/* 生成情報 */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-lg font-medium text-gray-900 mb-3">生成情報</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          プロンプト
                        </label>
                        <p className="text-sm text-gray-900 bg-white p-3 rounded border">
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
                  <div className="flex flex-wrap gap-4 justify-center">
                    <button
                      onClick={handleDownload}
                      className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                    >
                      <span className="mr-2">💾</span>
                      ダウンロード
                    </button>
                    
                    <button
                      onClick={handleRegenerate}
                      className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center"
                    >
                      <span className="mr-2">🔄</span>
                      再生成
                    </button>
                    
                    <button
                      onClick={onNavigateToHistory}
                      className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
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
