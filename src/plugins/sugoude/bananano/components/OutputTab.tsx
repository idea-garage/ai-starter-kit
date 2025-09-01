import React from 'react';
import { GenerationResult } from '../types/universal-tool';

interface OutputTabProps {
  result: GenerationResult | null;
  onRegenerate: () => void;
}

export const OutputTab: React.FC<OutputTabProps> = ({
  result,
  onRegenerate
}) => {
  if (!result) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">✨</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          生成結果がありません
        </h3>
        <p className="text-gray-500">
          入力タブで画像を生成してください
        </p>
      </div>
    );
  }

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = result.outputImage;
    link.download = `bananano-generated-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFavorite = () => {
    // TODO: お気に入り機能の実装
    console.log('お気に入りに追加:', result.id);
  };

  return (
    <div className="space-y-6">
      {/* 生成完了メッセージ */}
      <div className="bg-green-50 rounded-lg p-4 border border-green-200">
        <div className="flex items-center">
          <span className="text-2xl mr-3">✨</span>
          <div>
            <h3 className="text-lg font-semibold text-green-900">
              生成完了！
            </h3>
            <p className="text-green-700 text-sm">
              {new Date(result.timestamp).toLocaleString('ja-JP')}に生成されました
            </p>
          </div>
        </div>
      </div>

      {/* 画像比較 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 入力画像 */}
        {result.inputImage && (
          <div className="space-y-3">
            <h4 className="text-lg font-medium text-gray-900">入力画像</h4>
            <img
              src={result.inputImage}
              alt="入力画像"
              className="w-full h-64 object-cover rounded-lg border border-gray-200"
            />
          </div>
        )}

        {/* 生成画像 */}
        <div className="space-y-3">
          <h4 className="text-lg font-medium text-gray-900">生成画像</h4>
          <img
            src={result.outputImage}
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
              {result.prompt}
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              パラメーター
            </label>
            <div className="bg-white p-3 rounded border text-sm text-gray-900">
              {Object.entries(result.parameters).map(([key, value]) => (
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
          onClick={onRegenerate}
          className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center"
        >
          <span className="mr-2">🔄</span>
          再生成
        </button>
        
        <button
          onClick={handleFavorite}
          className="px-6 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors flex items-center"
        >
          <span className="mr-2">⭐</span>
          お気に入り
        </button>
      </div>

      {/* 共有・SNS投稿 */}
      <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
        <h4 className="text-lg font-medium text-blue-900 mb-3">共有・投稿</h4>
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
            📘 Facebook
          </button>
          <button className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors text-sm">
            📷 Instagram
          </button>
          <button className="px-4 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors text-sm">
            🐦 Twitter
          </button>
          <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
            📺 YouTube
          </button>
        </div>
      </div>
    </div>
  );
};

