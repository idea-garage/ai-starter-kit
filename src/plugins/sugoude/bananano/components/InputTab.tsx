import React, { useState } from 'react';
import { UniversalTool as UniversalToolType, GenerationResult } from '../types/universal-tool';
import { ParameterInput } from './ParameterInput';
import { ImageUpload } from './ImageUpload';

interface InputTabProps {
  tool: UniversalToolType;
  onGenerationComplete: (result: GenerationResult) => void;
}

export const InputTab: React.FC<InputTabProps> = ({
  tool,
  onGenerationComplete
}) => {
  const [inputImage, setInputImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [parameters, setParameters] = useState<Record<string, any>>({});
  const [isGenerating, setIsGenerating] = useState(false);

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
      // TODO: 実際のAPI呼び出しを実装
      await new Promise(resolve => setTimeout(resolve, 2000)); // シミュレーション
      
      // 仮の生成結果（実際の実装ではAPIから返される画像）
      const generationResult: GenerationResult = {
        id: `gen-${Date.now()}`,
        toolId: tool.id,
        inputImage: inputImage || undefined,
        outputImage: `https://via.placeholder.com/512x512/0ea5e9/ffffff?text=${encodeURIComponent(tool.name)}`,
        prompt,
        parameters,
        timestamp: new Date(),
        isFavorite: false
      };
      
      onGenerationComplete(generationResult);
    } catch (error) {
      console.error('生成エラー:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const canGenerate = prompt.trim().length > 0;

  return (
    <div className="space-y-6">
      {/* ツール情報 */}
      <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
        <div className="flex items-center mb-2">
          <span className="text-2xl mr-3">{tool.icon}</span>
          <h3 className="text-lg font-semibold text-blue-900">{tool.name}</h3>
        </div>
        <p className="text-blue-700 text-sm">{tool.description}</p>
      </div>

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
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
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
      <div className="flex justify-center">
        <button
          onClick={handleGenerate}
          disabled={!canGenerate || isGenerating}
          className={`px-8 py-3 rounded-lg font-medium transition-all duration-300 ${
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

      {/* 例 */}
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
  );
};

