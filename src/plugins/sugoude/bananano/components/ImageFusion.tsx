import React, { useState } from 'react';
import { Button, Select, MultiImageSelector } from './ui/index';
import { cn } from '../styles/utils';

interface FusionSettings {
  fusionMethod: string;
  blendStrength: number;
  preserveDetails: boolean;
  outputSize: string;
  seamlessBlending: boolean;
}

const FUSION_METHOD_OPTIONS = [
  { value: 'natural-blend', label: '自然な融合' },
  { value: 'layered-composition', label: 'レイヤー合成' },
  { value: 'morphing-blend', label: 'モーフィング融合' },
  { value: 'style-transfer-fusion', label: 'スタイル転写融合' },
  { value: 'collage-style', label: 'コラージュ風' },
  { value: 'dreamlike-merge', label: '夢想的融合' },
];

const OUTPUT_SIZE_OPTIONS = [
  { value: '512x512', label: '512×512 (正方形)' },
  { value: '768x768', label: '768×768 (高解像度)' },
  { value: '1024x1024', label: '1024×1024 (超高解像度)' },
  { value: '16:9', label: '16:9 (横長)' },
  { value: '9:16', label: '9:16 (縦長)' },
  { value: 'custom', label: 'カスタムサイズ' },
];

export const ImageFusion: React.FC = () => {
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [fusionPrompt, setFusionPrompt] = useState('');
  const [settings, setSettings] = useState<FusionSettings>({
    fusionMethod: 'natural-blend',
    blendStrength: 70,
    preserveDetails: true,
    outputSize: '1024x1024',
    seamlessBlending: true,
  });
  const [isFusing, setIsFusing] = useState(false);
  const [fusedImage, setFusedImage] = useState<string | null>(null);
  const [fusionHistory, setFusionHistory] = useState<string[]>([]);
  const [customSize, setCustomSize] = useState({ width: 1024, height: 1024 });

  const handleImagesSelect = (imageUrls: string[]) => {
    setUploadedImages(imageUrls);
    setFusedImage(null);
    setFusionHistory([]);
  };



  const handleImageFusion = async () => {
    if (uploadedImages.length < 2 || !fusionPrompt.trim()) return;

    setIsFusing(true);
    
    try {
      // TODO: 実際のAPI呼び出しを実装
      await new Promise(resolve => setTimeout(resolve, 3000)); // シミュレーション
      
      // 仮の融合結果（実際の実装ではAPIから返される画像）
      const fusionResult = `https://via.placeholder.com/1024x1024/8b5cf6/ffffff?text=Fused+Image+${fusionHistory.length + 1}`;
      setFusedImage(fusionResult);
      
      // 履歴に追加
      setFusionHistory(prev => [...prev, fusionResult]);
    } catch (error) {
      console.error('画像融合エラー:', error);
    } finally {
      setIsFusing(false);
    }
  };

  const handleDownload = () => {
    if (!fusedImage) return;
    
    const link = document.createElement('a');
    link.href = fusedImage;
    link.download = `bananano-fusion-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setUploadedImages([]);
    setFusedImage(null);
    setFusionHistory([]);
    setFusionPrompt('');
  };

  const handleUndo = () => {
    if (fusionHistory.length > 0) {
      const newHistory = fusionHistory.slice(0, -1);
      setFusionHistory(newHistory);
      setFusedImage(newHistory.length > 0 ? newHistory[newHistory.length - 1] : null);
    }
  };

  const canFuse = uploadedImages.length >= 2 && fusionPrompt.trim();

  return (
    <div className="space-y-6">
      {/* 画像アップロード */}
      <div>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">画像アップロード</h2>
          
          <MultiImageSelector
            onImagesSelect={handleImagesSelect}
            currentImages={uploadedImages}
            placeholder="融合したい画像を選択してください（最低2枚、最大4枚）"
            maxSize={8}
            maxCount={4}
          />
          
          {uploadedImages.length > 0 && (
            <div className="flex justify-center">
              <button 
                onClick={handleReset}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                リセット
              </button>
            </div>
          )}
          
          {uploadedImages.length > 0 && (
            <div className="text-sm text-gray-600 text-center">
              アップロード済み: {uploadedImages.length}/4 枚
            </div>
          )}
        </div>
      </div>

      {/* 融合設定 */}
      {uploadedImages.length >= 2 && (
        <div>
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">融合設定</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* 融合方法 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  融合方法
                </label>
                <Select
                  value={settings.fusionMethod}
                  onChange={(value: any) => setSettings(prev => ({ ...prev, fusionMethod: value }))}
                  options={FUSION_METHOD_OPTIONS}
                />
              </div>

              {/* 出力サイズ */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  出力サイズ
                </label>
                <Select
                  value={settings.outputSize}
                  onChange={(value: any) => setSettings(prev => ({ ...prev, outputSize: value }))}
                  options={OUTPUT_SIZE_OPTIONS}
                />
              </div>

              {/* 融合強度 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  融合強度: {settings.blendStrength}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={settings.blendStrength}
                  onChange={(e) => setSettings(prev => ({ ...prev, blendStrength: parseInt(e.target.value) }))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              {/* カスタムサイズ */}
              {settings.outputSize === 'custom' && (
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      幅
                    </label>
                    <input
                      type="number"
                      min="256"
                      max="2048"
                      value={customSize.width}
                      onChange={(e) => setCustomSize(prev => ({ ...prev, width: parseInt(e.target.value) }))}
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      高さ
                    </label>
                    <input
                      type="number"
                      min="256"
                      max="2048"
                      value={customSize.height}
                      onChange={(e) => setCustomSize(prev => ({ ...prev, height: parseInt(e.target.value) }))}
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* 詳細設定 */}
            <div className="space-y-3">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="preserveDetails"
                  checked={settings.preserveDetails}
                  onChange={(e) => setSettings(prev => ({ ...prev, preserveDetails: e.target.checked }))}
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                />
                <label htmlFor="preserveDetails" className="ml-2 text-sm text-gray-700">
                  元画像の詳細を保持する
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="seamlessBlending"
                  checked={settings.seamlessBlending}
                  onChange={(e) => setSettings(prev => ({ ...prev, seamlessBlending: e.target.checked }))}
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                />
                <label htmlFor="seamlessBlending" className="ml-2 text-sm text-gray-700">
                  シームレスな融合を行う
                </label>
              </div>
            </div>

            {/* 融合指示 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                融合指示
              </label>
              <textarea
                value={fusionPrompt}
                onChange={(e) => setFusionPrompt(e.target.value)}
                placeholder="4つの画像を自然に融合して、新しい風景を作成してください..."
                className="h-24 w-full rounded-md border border-gray-300 p-3 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                maxLength={300}
              />
              <div className="text-right text-sm text-gray-500">
                {fusionPrompt.length}/300
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 融合実行ボタン */}
      {canFuse && (
        <div className="text-center">
          <button
            onClick={handleImageFusion}
            disabled={isFusing}
            className="px-8 py-3 text-lg border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isFusing ? '融合中...' : '画像融合実行'}
          </button>
        </div>
      )}

      {/* 融合結果 */}
      {fusedImage && (
        <div>
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">融合結果</h2>
            
            <div className="space-y-6">
              {/* 元画像 */}
              <div>
                <h3 className="text-lg font-medium text-gray-700 mb-3">元画像</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {uploadedImages.map((image, index) => (
                    <div key={index} className="relative">
                      <img
                        src={image}
                        alt={`元画像${index + 1}`}
                        className="w-full h-24 object-cover rounded-lg shadow-sm"
                      />
                      <div className="absolute top-1 left-1 bg-blue-500 text-white text-xs px-2 py-1 rounded">
                        {index + 1}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* 融合結果 */}
              <div>
                <h3 className="text-lg font-medium text-gray-700 mb-3">融合結果</h3>
                <div className="flex justify-center">
                  <img
                    src={fusedImage}
                    alt="融合結果"
                    className="max-w-full h-auto max-h-96 rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </div>
            
            {/* 操作ボタン */}
            <div className="flex justify-center gap-4">
              <button 
                onClick={handleDownload}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                📥 ダウンロード
              </button>
              <button 
                onClick={handleUndo}
                disabled={fusionHistory.length === 0}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ↩️ 元に戻す
              </button>
              <button 
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                🔄 融合を続ける
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 融合履歴 */}
      {fusionHistory.length > 0 && (
        <div>
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">融合履歴</h2>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {fusionHistory.map((image, index) => (
                <div key={index} className="flex-shrink-0">
                  <img
                    src={image}
                    alt={`融合${index + 1}`}
                    className="w-20 h-20 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setFusedImage(image)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 使用例 */}
      <div>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">使用例</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <h4 className="font-medium text-gray-800 mb-2">風景融合</h4>
              <p>複数の風景写真を融合して、新しい理想的な風景を作成</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-800 mb-2">アート合成</h4>
              <p>異なるアートスタイルの画像を融合して、ユニークな作品を作成</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-800 mb-2">ポートレート合成</h4>
              <p>複数の人物写真から最適な表情やポーズを融合</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-800 mb-2">デザイン要素</h4>
              <p>ロゴ、アイコン、テクスチャを融合して新しいデザインを作成</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
