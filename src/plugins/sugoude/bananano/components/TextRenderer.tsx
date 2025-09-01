import React, { useState } from 'react';
import { Card, Button, Input, Select } from './ui/index';
import { cn } from '../styles/utils';

interface TextRenderSettings {
  fontFamily: string;
  fontSize: number;
  fontWeight: string;
  textColor: string;
  backgroundColor: string;
  alignment: string;
  letterSpacing: number;
  lineHeight: number;
  shadow: boolean;
  shadowColor: string;
  shadowBlur: number;
  shadowOffsetX: number;
  shadowOffsetY: number;
}

const FONT_FAMILY_OPTIONS = [
  { value: 'Inter', label: 'Inter (モダン)' },
  { value: 'Roboto', label: 'Roboto (読みやすい)' },
  { value: 'Open Sans', label: 'Open Sans (クリーン)' },
  { value: 'Lato', label: 'Lato (エレガント)' },
  { value: 'Poppins', label: 'Poppins (モダン)' },
  { value: 'Montserrat', label: 'Montserrat (スタイリッシュ)' },
  { value: 'Playfair Display', label: 'Playfair Display (クラシック)' },
  { value: 'Merriweather', label: 'Merriweather (セリフ)' },
];

const FONT_WEIGHT_OPTIONS = [
  { value: '100', label: 'Thin (100)' },
  { value: '200', label: 'Extra Light (200)' },
  { value: '300', label: 'Light (300)' },
  { value: '400', label: 'Regular (400)' },
  { value: '500', label: 'Medium (500)' },
  { value: '600', label: 'Semi Bold (600)' },
  { value: '700', label: 'Bold (700)' },
  { value: '800', label: 'Extra Bold (800)' },
  { value: '900', label: 'Black (900)' },
];

const ALIGNMENT_OPTIONS = [
  { value: 'left', label: '左揃え' },
  { value: 'center', label: '中央揃え' },
  { value: 'right', label: '右揃え' },
  { value: 'justify', label: '両端揃え' },
];

const COLOR_OPTIONS = [
  { value: '#000000', label: '黒' },
  { value: '#ffffff', label: '白' },
  { value: '#ff0000', label: '赤' },
  { value: '#00ff00', label: '緑' },
  { value: '#0000ff', label: '青' },
  { value: '#ffff00', label: '黄' },
  { value: '#ff00ff', label: 'マゼンタ' },
  { value: '#00ffff', label: 'シアン' },
  { value: '#ffa500', label: 'オレンジ' },
  { value: '#800080', label: '紫' },
  { value: '#a52a2a', label: '茶' },
  { value: '#808080', label: 'グレー' },
];

export const TextRenderer: React.FC = () => {
  const [text, setText] = useState('Hello World!');
  const [settings, setSettings] = useState<TextRenderSettings>({
    fontFamily: 'Inter',
    fontSize: 48,
    fontWeight: '400',
    textColor: '#000000',
    backgroundColor: '#ffffff',
    alignment: 'center',
    letterSpacing: 0,
    lineHeight: 1.2,
    shadow: false,
    shadowColor: '#000000',
    shadowBlur: 4,
    shadowOffsetX: 2,
    shadowOffsetY: 2,
  });
  const [isRendering, setIsRendering] = useState(false);
  const [renderedImage, setRenderedImage] = useState<string | null>(null);
  const [renderHistory, setRenderHistory] = useState<string[]>([]);

  const handleRender = async () => {
    if (!text.trim()) return;

    setIsRendering(true);
    
    try {
      // TODO: 実際のAPI呼び出しを実装
      await new Promise(resolve => setTimeout(resolve, 2000)); // シミュレーション
      
      // 仮のレンダリング結果（実際の実装ではAPIから返される画像）
      const renderResult = `https://via.placeholder.com/800x400/${settings.backgroundColor.replace('#', '')}/ffffff?text=${encodeURIComponent(text)}`;
      setRenderedImage(renderResult);
      
      // 履歴に追加
      setRenderHistory(prev => [...prev, renderResult]);
    } catch (error) {
      console.error('テキストレンダリングエラー:', error);
    } finally {
      setIsRendering(false);
    }
  };

  const handleDownload = () => {
    if (!renderedImage) return;
    
    const link = document.createElement('a');
    link.href = renderedImage;
    link.download = `bananano-text-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setSettings({
      fontFamily: 'Inter',
      fontSize: 48,
      fontWeight: '400',
      textColor: '#000000',
      backgroundColor: '#ffffff',
      alignment: 'center',
      letterSpacing: 0,
      lineHeight: 1.2,
      shadow: false,
      shadowColor: '#000000',
      shadowBlur: 4,
      shadowOffsetX: 2,
      shadowOffsetY: 2,
    });
    setRenderedImage(null);
    setRenderHistory([]);
  };

  const handleUndo = () => {
    if (renderHistory.length > 0) {
      const newHistory = renderHistory.slice(0, -1);
      setRenderHistory(newHistory);
      setRenderedImage(newHistory.length > 0 ? newHistory[newHistory.length - 1] : null);
    }
  };

  const canRender = text.trim().length > 0;

  return (
    <div className="space-y-6">
      {/* テキスト入力 */}
      <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">テキスト入力</h2>
          
          <div className="space-y-2">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="レンダリングしたいテキストを入力してください..."
              className="h-32 w-full rounded-md border border-gray-300 p-3 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none"
              maxLength={500}
            />
            <div className="text-right text-sm text-gray-500">
              {text.length}/500
            </div>
          </div>
        </div>

      {/* フォント設定 */}
      <Card>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">フォント設定</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* フォントファミリー */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                フォントファミリー
              </label>
              <Select
                value={settings.fontFamily}
                onChange={(value: any) => setSettings(prev => ({ ...prev, fontFamily: value }))}
                options={FONT_FAMILY_OPTIONS}
              />
            </div>

            {/* フォントサイズ */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                フォントサイズ: {settings.fontSize}px
              </label>
              <input
                type="range"
                min="12"
                max="120"
                value={settings.fontSize}
                onChange={(e) => setSettings(prev => ({ ...prev, fontSize: parseInt(e.target.value) }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>

            {/* フォントウェイト */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                フォントウェイト
              </label>
              <Select
                value={settings.fontWeight}
                onChange={(value: any) => setSettings(prev => ({ ...prev, fontWeight: value }))}
                options={FONT_WEIGHT_OPTIONS}
              />
            </div>

            {/* 文字間隔 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                文字間隔: {settings.letterSpacing}px
              </label>
              <input
                type="range"
                min="-5"
                max="20"
                value={settings.letterSpacing}
                onChange={(e) => setSettings(prev => ({ ...prev, letterSpacing: parseInt(e.target.value) }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>

            {/* 行間 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                行間: {settings.lineHeight}
              </label>
              <input
                type="range"
                min="0.8"
                max="3"
                step="0.1"
                value={settings.lineHeight}
                onChange={(e) => setSettings(prev => ({ ...prev, lineHeight: parseFloat(e.target.value) }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>

            {/* テキスト配置 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                テキスト配置
              </label>
              <Select
                value={settings.alignment}
                onChange={(value: any) => setSettings(prev => ({ ...prev, alignment: value }))}
                options={ALIGNMENT_OPTIONS}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* カラー設定 */}
      <Card>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">カラー設定</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* テキストカラー */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                テキストカラー
              </label>
              <Select
                value={settings.textColor}
                onChange={(value: any) => setSettings(prev => ({ ...prev, textColor: value }))}
                options={COLOR_OPTIONS}
              />
              <div className="mt-2 flex items-center gap-2">
                <div
                  className="w-6 h-6 rounded border border-gray-300"
                  style={{ backgroundColor: settings.textColor }}
                />
                <input
                  type="color"
                  value={settings.textColor}
                  onChange={(e) => setSettings(prev => ({ ...prev, textColor: e.target.value }))}
                  className="w-8 h-8 rounded border border-gray-300"
                />
              </div>
            </div>

            {/* 背景カラー */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                背景カラー
              </label>
              <Select
                value={settings.backgroundColor}
                onChange={(value: any) => setSettings(prev => ({ ...prev, backgroundColor: value }))}
                options={COLOR_OPTIONS}
              />
              <div className="mt-2 flex items-center gap-2">
                <div
                  className="w-6 h-6 rounded border border-gray-300"
                  style={{ backgroundColor: settings.backgroundColor }}
                />
                <input
                  type="color"
                  value={settings.backgroundColor}
                  onChange={(e) => setSettings(prev => ({ ...prev, backgroundColor: e.target.value }))}
                  className="w-8 h-8 rounded border border-gray-300"
                />
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* シャドウ設定 */}
      <Card>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">シャドウ設定</h2>
          
          <div className="space-y-4">
            {/* シャドウ有効/無効 */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="shadow"
                checked={settings.shadow}
                onChange={(e) => setSettings(prev => ({ ...prev, shadow: e.target.checked }))}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded"
              />
              <label htmlFor="shadow" className="ml-2 text-sm text-gray-700">
                シャドウを有効にする
              </label>
            </div>

            {settings.shadow && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* シャドウカラー */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    シャドウカラー
                  </label>
                  <Select
                    value={settings.shadowColor}
                    onChange={(value: any) => setSettings(prev => ({ ...prev, shadowColor: value }))}
                    options={COLOR_OPTIONS}
                  />
                  <div className="mt-2 flex items-center gap-2">
                    <div
                      className="w-6 h-6 rounded border border-gray-300"
                      style={{ backgroundColor: settings.shadowColor }}
                    />
                    <input
                      type="color"
                      value={settings.shadowColor}
                      onChange={(e) => setSettings(prev => ({ ...prev, shadowColor: e.target.value }))}
                      className="w-8 h-8 rounded border border-gray-300"
                    />
                  </div>
                </div>

                {/* シャドウブラー */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    シャドウブラー: {settings.shadowBlur}px
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    value={settings.shadowBlur}
                    onChange={(e) => setSettings(prev => ({ ...prev, shadowBlur: parseInt(e.target.value) }))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                </div>

                {/* シャドウオフセットX */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    シャドウオフセットX: {settings.shadowOffsetX}px
                  </label>
                  <input
                    type="range"
                    min="-20"
                    max="20"
                    value={settings.shadowOffsetX}
                    onChange={(e) => setSettings(prev => ({ ...prev, shadowOffsetX: parseInt(e.target.value) }))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                </div>

                {/* シャドウオフセットY */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    シャドウオフセットY: {settings.shadowOffsetY}px
                  </label>
                  <input
                    type="range"
                    min="-20"
                    max="20"
                    value={settings.shadowOffsetY}
                    onChange={(e) => setSettings(prev => ({ ...prev, shadowOffsetY: parseInt(e.target.value) }))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* プレビュー */}
      <Card>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">プレビュー</h2>
          
          <div className="border border-gray-300 rounded-lg p-8 overflow-auto">
            <div
              className="min-h-[200px] flex items-center justify-center"
              style={{
                backgroundColor: settings.backgroundColor,
                fontFamily: settings.fontFamily,
                fontSize: `${settings.fontSize}px`,
                fontWeight: settings.fontWeight,
                color: settings.textColor,
                textAlign: settings.alignment as any,
                letterSpacing: `${settings.letterSpacing}px`,
                lineHeight: settings.lineHeight,
                textShadow: settings.shadow
                  ? `${settings.shadowOffsetX}px ${settings.shadowOffsetY}px ${settings.shadowBlur}px ${settings.shadowColor}`
                  : 'none',
              }}
            >
              {text || 'プレビューテキスト'}
            </div>
          </div>
        </div>
      </Card>

      {/* レンダリング実行ボタン */}
      <div className="text-center">
        <Button
          onClick={handleRender}
          disabled={!canRender || isRendering}
          loading={isRendering}
          size="lg"
          className="px-8 py-3 text-lg"
        >
          {isRendering ? 'レンダリング中...' : 'テキストレンダリング実行'}
        </Button>
      </div>

      {/* レンダリング結果 */}
      {renderedImage && (
        <Card>
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">レンダリング結果</h2>
            
            <div className="flex justify-center">
              <img
                src={renderedImage}
                alt="レンダリング結果"
                className="max-w-full h-auto rounded-lg shadow-lg"
              />
            </div>
            
            <div className="flex justify-center gap-4">
              <Button onClick={handleDownload} variant="outline">
                📥 ダウンロード
              </Button>
              <Button onClick={handleUndo} variant="ghost" disabled={renderHistory.length === 0}>
                ↩️ 元に戻す
              </Button>
              <Button variant="secondary">
                🔄 レンダリングを続ける
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* レンダリング履歴 */}
      {renderHistory.length > 0 && (
        <Card>
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">レンダリング履歴</h2>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {renderHistory.map((image, index) => (
                <div key={index} className="flex-shrink-0">
                  <img
                    src={image}
                    alt={`レンダリング${index + 1}`}
                    className="w-20 h-20 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setRenderedImage(image)}
                  />
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* リセットボタン */}
      <div className="text-center">
        <Button onClick={handleReset} variant="ghost">
          🔄 設定をリセット
        </Button>
      </div>
    </div>
  );
};
