import React, { useState } from 'react';
import { Card, Button, Select, ImageSelector } from './ui/index';
import { cn } from '../styles/utils';

interface StyleTransferSettings {
  transferStrength: number;
  preserveContent: boolean;
  blendMode: string;
}

const BLEND_MODE_OPTIONS = [
  { value: 'normal', label: '通常' },
  { value: 'overlay', label: 'オーバーレイ' },
  { value: 'soft-light', label: 'ソフトライト' },
  { value: 'hard-light', label: 'ハードライト' },
  { value: 'color', label: 'カラー' },
  { value: 'luminosity', label: '輝度' },
];

export const StyleTransfer: React.FC = () => {
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [styleImage, setStyleImage] = useState<string | null>(null);
  const [transferPrompt, setTransferPrompt] = useState('');
  const [settings, setSettings] = useState<StyleTransferSettings>({
    transferStrength: 70,
    preserveContent: true,
    blendMode: 'normal',
  });
  const [isTransferring, setIsTransferring] = useState(false);
  const [transferredImage, setTransferredImage] = useState<string | null>(null);
  const [transferHistory, setTransferHistory] = useState<string[]>([]);

  const handleSourceImageSelect = (imageUrl: string) => {
    setSourceImage(imageUrl);
    setTransferredImage(null);
    setTransferHistory([]);
  };

  const handleStyleImageSelect = (imageUrl: string) => {
    setStyleImage(imageUrl);
    setTransferredImage(null);
    setTransferHistory([]);
  };

  const handleStyleTransfer = async () => {
    if (!sourceImage || !styleImage || !transferPrompt.trim()) return;

    setIsTransferring(true);
    
    try {
      // TODO: 実際のAPI呼び出しを実装
      await new Promise(resolve => setTimeout(resolve, 3000)); // シミュレーション
      
      // 仮の転写結果（実際の実装ではAPIから返される画像）
      const transferResult = `https://via.placeholder.com/512x512/d946ef/ffffff?text=Style+Transferred`;
      setTransferredImage(transferResult);
      
      // 履歴に追加
      setTransferHistory(prev => [...prev, transferResult]);
    } catch (error) {
      console.error('スタイル転写エラー:', error);
    } finally {
      setIsTransferring(false);
    }
  };

  const handleDownload = () => {
    if (!transferredImage) return;
    
    const link = document.createElement('a');
    link.href = transferredImage;
    link.download = `bananano-style-transfer-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setSourceImage(null);
    setStyleImage(null);
    setTransferredImage(null);
    setTransferHistory([]);
    setTransferPrompt('');
  };

  const handleUndo = () => {
    if (transferHistory.length > 0) {
      const newHistory = transferHistory.slice(0, -1);
      setTransferHistory(newHistory);
      setTransferredImage(newHistory.length > 0 ? newHistory[newHistory.length - 1] : null);
    }
  };

  const canTransfer = sourceImage && styleImage && transferPrompt.trim();

  return (
    <div className="space-y-6">
      {/* 画像アップロード */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 元画像 */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">元画像</h2>
          
          <ImageSelector
            onImageSelect={handleSourceImageSelect}
            currentImage={sourceImage}
            placeholder="内容を保持したい画像をクリックして選択"
            maxSize={8}
          />
        </div>

        {/* スタイル画像 */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">スタイル画像</h2>
          
          <ImageSelector
            onImageSelect={handleStyleImageSelect}
            currentImage={styleImage}
            placeholder="スタイルを適用したい画像をクリックして選択"
            maxSize={8}
          />
        </div>
      </div>

      {/* 転写設定 */}
      {canTransfer && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">転写設定</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 転写強度 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                転写強度: {settings.transferStrength}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.transferStrength}
                onChange={(e) => setSettings(prev => ({ ...prev, transferStrength: parseInt(e.target.value) }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>

            {/* ブレンドモード */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ブレンドモード
              </label>
              <Select
                value={settings.blendMode}
                onChange={(value: any) => setSettings(prev => ({ ...prev, blendMode: value }))}
                options={BLEND_MODE_OPTIONS}
              />
            </div>
          </div>

          {/* 内容保持 */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="preserveContent"
              checked={settings.preserveContent}
              onChange={(e) => setSettings(prev => ({ ...prev, preserveContent: e.target.checked }))}
              className="h-4 w-4 text-blue-600 border-gray-300 rounded"
            />
            <label htmlFor="preserveContent" className="ml-2 text-sm text-gray-700">
              元画像の内容を保持する
            </label>
          </div>

          {/* 転写指示 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              転写指示
            </label>
            <textarea
              value={transferPrompt}
              onChange={(e) => setTransferPrompt(e.target.value)}
              placeholder="スタイル画像の色合いとテクスチャを元画像に適用してください..."
              className="h-24 w-full rounded-md border border-gray-300 p-3 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none"
              maxLength={300}
            />
            <div className="text-right text-sm text-gray-500">
              {transferPrompt.length}/300
            </div>
          </div>
        </div>
      )}

      {/* 転写実行ボタン */}
      {canTransfer && (
        <div className="text-center">
          <Button
            onClick={handleStyleTransfer}
            disabled={isTransferring}
            loading={isTransferring}
            size="lg"
            className="px-8 py-3 text-lg"
          >
            {isTransferring ? '転写中...' : 'スタイル転写実行'}
          </Button>
        </div>
      )}

      {/* 転写結果 */}
      {transferredImage && sourceImage && styleImage && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">転写結果</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* 元画像 */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">元画像</h3>
              <img
                src={sourceImage}
                alt="元画像"
                className="w-full h-auto rounded-lg shadow-md"
              />
            </div>
            
            {/* スタイル画像 */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">スタイル画像</h3>
              <img
                src={styleImage}
                alt="スタイル画像"
                className="w-full h-auto rounded-lg shadow-md"
              />
            </div>
            
            {/* 転写結果 */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">転写結果</h3>
              <img
                src={transferredImage}
                alt="転写結果"
                className="w-full h-auto rounded-lg shadow-md"
              />
            </div>
          </div>
          
          {/* 操作ボタン */}
          <div className="flex justify-center gap-4">
            <Button onClick={handleDownload} variant="outline">
              📥 ダウンロード
            </Button>
            <Button onClick={handleUndo} variant="ghost" disabled={transferHistory.length === 0}>
              ↩️ 元に戻す
            </Button>
            <Button variant="secondary">
              🔄 転写を続ける
            </Button>
          </div>
        </div>
      )}

      {/* 転写履歴 */}
      {transferHistory.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">転写履歴</h2>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {transferHistory.map((image, index) => (
              <div key={index} className="flex-shrink-0">
                <img
                  src={image}
                  alt={`転写${index + 1}`}
                  className="w-20 h-20 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setTransferredImage(image)}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* リセットボタン */}
      {(sourceImage || styleImage) && (
        <div className="text-center">
          <Button onClick={handleReset} variant="ghost">
            🔄 リセット
          </Button>
        </div>
      )}
    </div>
  );
};
