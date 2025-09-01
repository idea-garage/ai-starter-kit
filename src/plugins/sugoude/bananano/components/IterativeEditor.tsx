import React, { useState } from 'react';
import { Button, Select, ImageSelector } from './ui/index';
import { cn } from '../styles/utils';

interface EditStep {
  id: string;
  prompt: string;
  image: string;
  timestamp: Date;
  settings: {
    editType: string;
    intensity: number;
  };
}

interface IterativeSettings {
  editType: string;
  intensity: number;
  preserveHistory: boolean;
}

const EDIT_TYPE_OPTIONS = [
  { value: 'color-adjustment', label: '色調整' },
  { value: 'lighting-enhancement', label: '照明強化' },
  { value: 'detail-enhancement', label: '詳細強化' },
  { value: 'composition-improvement', label: '構図改善' },
  { value: 'style-refinement', label: 'スタイル洗練' },
  { value: 'texture-enhancement', label: 'テクスチャ強化' },
];

export const IterativeEditor: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [editSteps, setEditSteps] = useState<EditStep[]>([]);
  const [currentPrompt, setCurrentPrompt] = useState('');
  const [settings, setSettings] = useState<IterativeSettings>({
    editType: 'color-adjustment',
    intensity: 50,
    preserveHistory: true,
  });
  const [isEditing, setIsEditing] = useState(false);
  const [selectedStep, setSelectedStep] = useState<string | null>(null);

  const handleImageSelect = (imageUrl: string) => {
    setOriginalImage(imageUrl);
    setCurrentImage(imageUrl);
    setEditSteps([]);
    setSelectedStep(null);
  };

  const handleEdit = async () => {
    if (!currentImage || !currentPrompt.trim()) return;

    setIsEditing(true);
    
    try {
      // TODO: 実際のAPI呼び出しを実装
      await new Promise(resolve => setTimeout(resolve, 2000)); // シミュレーション
      
      // 仮の編集結果（実際の実装ではAPIから返される画像）
      const editedResult = `https://via.placeholder.com/512x512/f59e0b/ffffff?text=Iterative+Edit+${editSteps.length + 1}`;
      
      // 新しい編集ステップを作成
      const newStep: EditStep = {
        id: `step-${Date.now()}`,
        prompt: currentPrompt,
        image: editedResult,
        timestamp: new Date(),
        settings: { 
          editType: settings.editType,
          intensity: settings.intensity
        },
      };
      
      // 履歴に追加
      setEditSteps(prev => [...prev, newStep]);
      setCurrentImage(editedResult);
      setCurrentPrompt('');
      
      // 履歴保持設定が無効な場合、古い履歴を削除
      if (!settings.preserveHistory && editSteps.length >= 5) {
        setEditSteps(prev => prev.slice(-4));
      }
      
    } catch (error) {
      console.error('反復編集エラー:', error);
    } finally {
      setIsEditing(false);
    }
  };

  const handleStepSelect = (stepId: string) => {
    const step = editSteps.find(s => s.id === stepId);
    if (step) {
      setSelectedStep(stepId);
      setCurrentImage(step.image);
      setCurrentPrompt(step.prompt);
      setSettings(prev => ({
        ...prev,
        editType: step.settings.editType,
        intensity: step.settings.intensity
      }));
    }
  };

  const handleRevertToStep = (stepId: string) => {
    const step = editSteps.find(s => s.id === stepId);
    if (step) {
      setCurrentImage(step.image);
      setSelectedStep(stepId);
      
      // そのステップ以降の履歴を削除
      const stepIndex = editSteps.findIndex(s => s.id === stepId);
      setEditSteps(prev => prev.slice(0, stepIndex + 1));
    }
  };

  const handleDownload = () => {
    if (!currentImage) return;
    
    const link = document.createElement('a');
    link.href = currentImage;
    link.download = `bananano-iterative-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setOriginalImage(null);
    setCurrentImage(null);
    setEditSteps([]);
    setSelectedStep(null);
    setCurrentPrompt('');
  };

  const canEdit = currentImage && currentPrompt.trim();

  return (
    <div className="space-y-6">
      {/* 画像アップロード */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">元画像</h2>
        
        {!originalImage ? (
          <div className="text-center">
            <p className="text-gray-600 mb-4">画像をドラッグ&ドロップまたはクリックして選択</p>
            <ImageSelector
              onImageSelect={handleImageSelect}
              placeholder="画像をクリックして選択"
              maxSize={8}
            />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-center">
                              <img
                  src={currentImage || ''}
                  alt="現在の画像"
                  className="max-h-96 rounded-lg shadow-lg"
                />
            </div>
            <div className="flex justify-center gap-2">
              <ImageSelector
                onImageSelect={handleImageSelect}
                placeholder="別の画像を選択"
                maxSize={8}
              />
              <Button onClick={handleReset} variant="ghost">
                リセット
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* 編集履歴 */}
      {editSteps.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">編集履歴</h2>
          
          <div className="flex gap-2 overflow-x-auto pb-2">
            {/* 元画像 */}
            <div className="flex-shrink-0">
              <div className="relative">
                <img
                  src={originalImage || ''}
                  alt="元画像"
                  className={cn(
                    "w-20 h-20 object-cover rounded-lg cursor-pointer transition-all",
                    !selectedStep ? "ring-2 ring-blue-500" : "hover:opacity-80"
                  )}
                  onClick={() => {
                    setSelectedStep(null);
                    if (originalImage) {
                      setCurrentImage(originalImage);
                    }
                  }}
                />
                <div className="absolute -top-2 -left-2 bg-blue-500 text-white text-xs px-1 rounded">
                  元
                </div>
              </div>
            </div>
            
            {/* 編集ステップ */}
            {editSteps.map((step, index) => (
              <div key={step.id} className="flex-shrink-0">
                <div className="relative">
                  <img
                    src={step.image}
                    alt={`編集${index + 1}`}
                    className={cn(
                      "w-20 h-20 object-cover rounded-lg cursor-pointer transition-all",
                      selectedStep === step.id ? "ring-2 ring-blue-500" : "hover:opacity-80"
                    )}
                    onClick={() => handleStepSelect(step.id)}
                  />
                  <div className="absolute -top-2 -left-2 bg-green-500 text-white text-xs px-1 rounded">
                    {index + 1}
                  </div>
                  <div className="absolute -top-2 -right-2">
                    <Button
                      onClick={() => handleRevertToStep(step.id)}
                      size="sm"
                      variant="ghost"
                      className="h-5 w-5 p-0 bg-white/80 hover:bg-white"
                    >
                      ↩️
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-sm text-gray-600">
            クリックしてステップを選択、↩️ボタンでそのステップに戻る
          </div>
        </div>
      )}

      {/* 編集設定 */}
      {currentImage && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">次の編集</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 編集タイプ */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                編集タイプ
              </label>
              <Select
                value={settings.editType}
                onChange={(value) => setSettings(prev => ({ ...prev, editType: value }))}
                options={EDIT_TYPE_OPTIONS}
              />
            </div>

            {/* 編集強度 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                編集強度: {settings.intensity}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.intensity}
                onChange={(e) => setSettings(prev => ({ ...prev, intensity: parseInt(e.target.value) }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>

          {/* 履歴保持設定 */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="preserveHistory"
              checked={settings.preserveHistory}
              onChange={(e) => setSettings(prev => ({ ...prev, preserveHistory: e.target.checked }))}
              className="h-4 w-4 text-blue-600 border-gray-300 rounded"
            />
            <label htmlFor="preserveHistory" className="ml-2 text-sm text-gray-700">
              編集履歴を保持する（最大10ステップ）
            </label>
          </div>

          {/* 編集指示 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              編集指示
            </label>
            <textarea
              value={currentPrompt}
              onChange={(e) => setCurrentPrompt(e.target.value)}
              placeholder="明度を少し上げて、コントラストを強くしてください..."
              className="h-24 w-full rounded-md border border-gray-300 p-3 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none"
              maxLength={300}
            />
            <div className="text-right text-sm text-gray-500">
              {currentPrompt.length}/300
            </div>
          </div>
        </div>
      )}

      {/* 編集実行ボタン */}
      {canEdit && (
        <div className="text-center">
          <Button
            onClick={handleEdit}
            disabled={isEditing}
            loading={isEditing}
            size="lg"
            className="px-8 py-3 text-lg"
          >
            {isEditing ? '編集中...' : '編集実行'}
          </Button>
        </div>
      )}

      {/* 現在の状態表示 */}
      {currentImage && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">現在の状態</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 元画像 */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">元画像</h3>
                              <img
                  src={originalImage || ''}
                  alt="元画像"
                  className="w-full h-auto rounded-lg shadow-md"
                />
            </div>
            
            {/* 現在の画像 */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">
                現在の画像
                {selectedStep && (
                  <span className="ml-2 text-sm text-blue-600">
                    (ステップ {editSteps.length > 0 ? editSteps.findIndex(s => s.id === selectedStep) + 1 : 0})
                  </span>
                )}
              </h3>
              <img
                src={currentImage}
                alt="現在の画像"
                className="w-full h-auto rounded-lg shadow-md"
              />
            </div>
          </div>
          
          {/* 操作ボタン */}
          <div className="flex justify-center gap-4">
            <Button onClick={handleDownload} variant="outline">
              📥 ダウンロード
            </Button>
            {editSteps.length > 0 && (
              <Button onClick={() => handleRevertToStep(editSteps[editSteps.length - 1].id)} variant="ghost">
                ↩️ 最後の編集に戻る
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
