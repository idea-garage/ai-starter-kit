import React, { useState } from 'react';
import { Button, Input, Select, Badge } from './ui/index';
import { cn } from '../styles/utils';

interface GenerationSettings {
  style: string;
  aspectRatio: string;
  quality: string;
  mood: string;
}

const STYLE_OPTIONS = [
  { value: 'realistic', label: 'フォトリアル' },
  { value: 'artistic', label: 'アート風' },
  { value: 'sketch', label: 'スケッチ' },
  { value: 'oil-painting', label: '油絵' },
  { value: 'watercolor', label: '水彩画' },
  { value: 'digital-art', label: 'デジタルアート' },
  { value: '3d-render', label: '3Dレンダー' },
];

const ASPECT_RATIO_OPTIONS = [
  { value: '1:1', label: '正方形 (1:1)' },
  { value: '16:9', label: '横長 (16:9)' },
  { value: '9:16', label: '縦長 (9:16)' },
  { value: '4:3', label: '標準 (4:3)' },
  { value: '3:4', label: '縦標準 (3:4)' },
  { value: '21:9', label: '超横長 (21:9)' },
];

const QUALITY_OPTIONS = [
  { value: 'standard', label: '標準' },
  { value: 'high', label: '高品質' },
  { value: 'ultra', label: '超高品質' },
  { value: 'pro', label: 'プロ仕様' },
];

const MOOD_OPTIONS = [
  { value: 'natural', label: '自然' },
  { value: 'mystical', label: '神秘的' },
  { value: 'bright', label: '明るい' },
  { value: 'calm', label: '落ち着いた' },
  { value: 'colorful', label: 'カラフル' },
  { value: 'monochrome', label: 'モノクロ' },
  { value: 'warm', label: '温かい' },
];

export const TextToImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [settings, setSettings] = useState<GenerationSettings>({
    style: '',
    aspectRatio: '',
    quality: '',
    mood: '',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generationHistory, setGenerationHistory] = useState<string[]>([]);
  const [showSettings, setShowSettings] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    
    try {
      // TODO: 実際のAPI呼び出しを実装
      await new Promise(resolve => setTimeout(resolve, 2000)); // シミュレーション
      
      // 仮の生成結果（実際の実装ではAPIから返される画像）
      const generationResult = `https://via.placeholder.com/512x512/0ea5e9/ffffff?text=Generated+Image+${generationHistory.length + 1}`;
      setGeneratedImage(generationResult);
      
      // 履歴に追加
      setGenerationHistory(prev => [...prev, generationResult]);
    } catch (error) {
      console.error('画像生成エラー:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!generatedImage) return;
    
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `bananano-generated-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setSettings({
      style: '',
      aspectRatio: '',
      quality: '',
      mood: '',
    });
    setGeneratedImage(null);
    setGenerationHistory([]);
    setShowSettings(false);
  };

  const handleUndo = () => {
    if (generationHistory.length > 0) {
      const newHistory = generationHistory.slice(0, -1);
      setGenerationHistory(newHistory);
      setGeneratedImage(newHistory.length > 0 ? newHistory[newHistory.length - 1] : null);
    }
  };

  const handleSettingToggle = (settingType: keyof GenerationSettings, value: string) => {
    setSettings(prev => ({
      ...prev,
      [settingType]: prev[settingType] === value ? '' : value
    }));
  };

  const canGenerate = prompt.trim().length > 0;

  return (
    <div className="space-y-4">
      {/* プロンプト入力 */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-900">プロンプト入力</h2>
        
        <div className="space-y-2">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="生成したい画像の詳細を入力してください..."
            className="h-24 w-full rounded-lg border border-gray-300 p-3 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none text-sm"
            maxLength={500}
          />
          <div className="text-right text-xs text-gray-500">
            {prompt.length}/500
          </div>
        </div>
      </div>

      {/* 生成設定（折りたたみ式） */}
      <div className="border border-gray-200/50 rounded-xl overflow-hidden">
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="w-full px-4 py-3 bg-gray-50/80 hover:bg-gray-100/80 transition-colors duration-200 flex items-center justify-between text-left"
        >
          <span className="font-medium text-gray-900">生成設定</span>
          <svg
            className={cn(
              'w-5 h-5 text-gray-500 transition-transform duration-200',
              showSettings && 'rotate-180'
            )}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {showSettings && (
          <div className="p-4 bg-white/90 backdrop-blur-sm space-y-3">
            {/* スタイル */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                スタイル
              </label>
              <div className="flex flex-wrap gap-2">
                {STYLE_OPTIONS.map((option) => (
                  <Badge
                    key={option.value}
                    variant={settings.style === option.value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handleSettingToggle('style', option.value)}
                  >
                    {option.label}
                  </Badge>
                ))}
              </div>
            </div>

            {/* アスペクト比 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                アスペクト比
              </label>
              <div className="flex flex-wrap gap-2">
                {ASPECT_RATIO_OPTIONS.map((option) => (
                  <Badge
                    key={option.value}
                    variant={settings.aspectRatio === option.value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handleSettingToggle('aspectRatio', option.value)}
                  >
                    {option.label}
                  </Badge>
                ))}
              </div>
            </div>

            {/* 品質 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                品質
              </label>
              <div className="flex flex-wrap gap-2">
                {QUALITY_OPTIONS.map((option) => (
                  <Badge
                    key={option.value}
                    variant={settings.quality === option.value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handleSettingToggle('quality', option.value)}
                  >
                    {option.label}
                  </Badge>
                ))}
              </div>
            </div>

            {/* ムード */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ムード
              </label>
              <div className="flex flex-wrap gap-2">
                {MOOD_OPTIONS.map((option) => (
                  <Badge
                    key={option.value}
                    variant={settings.mood === option.value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handleSettingToggle('mood', option.value)}
                  >
                    {option.label}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 生成実行ボタン */}
      <div className="text-center">
        <Button
          onClick={handleGenerate}
          disabled={!canGenerate || isGenerating}
          loading={isGenerating}
          size="lg"
          className="px-6 py-2 text-base"
        >
          {isGenerating ? '生成中...' : '画像生成実行'}
        </Button>
      </div>

      {/* 生成結果 */}
      {generatedImage && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">生成結果</h2>
          
          <div className="flex justify-center">
            <img
              src={generatedImage}
              alt="生成結果"
              className="max-w-full h-auto max-h-80 rounded-lg shadow-lg"
            />
          </div>
          
          <div className="flex justify-center gap-3">
            <Button onClick={handleDownload} variant="outline" size="sm">
              ダウンロード
            </Button>
            <Button onClick={handleUndo} variant="ghost" size="sm" disabled={generationHistory.length === 0}>
              元に戻す
            </Button>
            <Button variant="secondary" size="sm">
              生成を続ける
            </Button>
          </div>
        </div>
      )}

      {/* 生成履歴 */}
      {generationHistory.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">生成履歴</h2>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {generationHistory.map((image, index) => (
              <div key={index} className="flex-shrink-0">
                <img
                  src={image}
                  alt={`生成${index + 1}`}
                  className="w-16 h-16 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setGeneratedImage(image)}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* リセットボタン */}
      <div className="text-center">
        <Button onClick={handleReset} variant="ghost" size="sm">
          設定をリセット
        </Button>
      </div>
    </div>
  );
};
