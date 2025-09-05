import React, { useState } from 'react';
import { Card, Button, Select, Badge } from './ui/index';
import { ImageSelector } from './ui/index';
import { PresetSelector } from './PresetSelector';
import { IMAGE_EDIT_PRESETS, GROUPED_EDIT_PRESETS, getCategoryDisplayName, PresetOption } from '../config/preset';

interface EditSettings {
  editType: string;
  intensity: number;
  targetArea: string;
}

const EDIT_TYPE_OPTIONS = [
  { value: 'background-blur', label: '背景ぼかし' },
  { value: 'object-removal', label: 'オブジェクト除去' },
  { value: 'color-adjustment', label: '色調整' },
  { value: 'pose-change', label: 'ポーズ変更' },
  { value: 'lighting-enhancement', label: '照明強化' },
  { value: 'detail-enhancement', label: '詳細強化' },
];

const TARGET_AREA_OPTIONS = [
  { value: 'entire-image', label: '画像全体' },
  { value: 'foreground', label: '前景' },
  { value: 'background', label: '背景' },
  { value: 'specific-object', label: '特定オブジェクト' },
];

export const ImageEditor: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [editPrompt, setEditPrompt] = useState('');
  const [selectedPresets, setSelectedPresets] = useState<string[]>([]);
  const [settings, setSettings] = useState<EditSettings>({
    editType: 'background-blur',
    intensity: 50,
    targetArea: 'entire-image',
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editHistory, setEditHistory] = useState<string[]>([]);

  const handleImageSelect = (imageUrl: string) => {
    setOriginalImage(imageUrl);
    setEditedImage(null);
    setEditHistory([]);
  };

  // プリセット選択の処理
  const handlePresetToggle = (preset: string) => {
    setSelectedPresets(prev => 
      prev.includes(preset) 
        ? prev.filter(p => p !== preset)
        : [...prev, preset]
    );
    
    // 選択されたプリセットのプロンプトを編集欄に追加
    const presetData = IMAGE_EDIT_PRESETS.find(p => p.label === preset);
    if (presetData) {
      setEditPrompt(prev => 
        prev ? `${prev}、${presetData.prompt}` : presetData.prompt
      );
    }
  };

  // プロンプト生成関数
  const generateGeminiPrompt = (settings: EditSettings, editPrompt: string) => {
    let prompt = editPrompt;
    
    // 設定値を自然言語に変換
    if (settings.intensity !== 50) {
      const intensityText = settings.intensity > 50 ? '強く' : '控えめに';
      prompt += ` ${intensityText}適用してください。`;
    }
    
    if (settings.targetArea !== 'entire-image') {
      const areaMap = {
        'foreground': '前景のみ',
        'background': '背景のみ',
        'specific-object': '特定のオブジェクトのみ'
      };
      prompt += ` ${areaMap[settings.targetArea as keyof typeof areaMap]}を編集してください。`;
    }
    
    return prompt;
  };

  const handleEdit = async () => {
    if (!originalImage || !editPrompt.trim()) return;

    setIsEditing(true);
    
    try {
      // Gemini API用のプロンプトを生成
      const geminiPrompt = generateGeminiPrompt(settings, editPrompt);
      
      // TODO: 実際のSupabase Function呼び出しを実装
      await new Promise(resolve => setTimeout(resolve, 2000)); // シミュレーション
      
      // 仮の編集結果（実際の実装ではAPIから返される画像）
      const editedResult = `https://via.placeholder.com/512x512/10b981/ffffff?text=Edited+Image`;
      setEditedImage(editedResult);
      
      // 履歴に追加
      setEditHistory(prev => [...prev, editedResult]);
    } catch (error) {
      console.error('画像編集エラー:', error);
    } finally {
      setIsEditing(false);
    }
  };

  const handleDownload = () => {
    if (!editedImage) return;
    
    const link = document.createElement('a');
    link.href = editedImage;
    link.download = `bananano-edited-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setEditedImage(null);
    setEditHistory([]);
    setEditPrompt('');
    setSelectedPresets([]);
  };

  const handleUndo = () => {
    if (editHistory.length > 0) {
      const newHistory = editHistory.slice(0, -1);
      setEditHistory(newHistory);
      setEditedImage(newHistory.length > 0 ? newHistory[newHistory.length - 1] : null);
    }
  };

  return (
    <div className="space-y-6">
      {/* 画像アップロード */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">元画像</h2>
        
        <ImageSelector
          onImageSelect={handleImageSelect}
          currentImage={originalImage}
          placeholder="画像をクリックして選択"
        />
        
        {originalImage && (
          <div className="flex justify-center">
            <Button onClick={handleReset} variant="ghost">
              リセット
            </Button>
          </div>
        )}
      </div>

      {/* プリセット編集指示 - 画像選択前から表示 */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">編集指示の選択</h2>
        
        {/* カテゴリ別プリセット */}
        {Object.entries(GROUPED_EDIT_PRESETS).map(([category, presets]) => (
          <PresetSelector
            key={category}
            title={getCategoryDisplayName(category)}
            presets={presets as PresetOption[]}
            selectedPresets={selectedPresets}
            onPresetToggle={handlePresetToggle}
            maxSelections={5}
            showDescription={true}
          />
        ))}
        
        {/* 選択されたプリセットの表示 */}
        {selectedPresets.length > 0 && (
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="text-sm font-medium text-blue-800 mb-2">選択された編集指示:</h4>
            <div className="flex flex-wrap gap-2">
              {selectedPresets.map(preset => (
                <Badge key={preset} variant="default" className="bg-blue-100 text-blue-800">
                  {preset}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>


      {/* 編集実行ボタン */}
      <div className="text-center">
        <Button
          onClick={handleEdit}
          disabled={!editPrompt.trim() || isEditing}
          loading={isEditing}
          size="lg"
          className="px-8 py-3 text-lg"
        >
          {isEditing ? '編集中...' : '画像編集実行'}
        </Button>
      </div>

      {/* 編集結果 */}
      {editedImage && originalImage && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">編集結果</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 元画像 */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">元画像</h3>
              <img
                src={originalImage}
                alt="元画像"
                className="w-full h-auto rounded-lg shadow-md"
              />
            </div>
            
            {/* 編集後画像 */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">編集後画像</h3>
              <img
                src={editedImage}
                alt="編集後画像"
                className="w-full h-auto rounded-lg shadow-md"
              />
            </div>
          </div>
          
          {/* 操作ボタン */}
          <div className="flex justify-center gap-4">
            <Button onClick={handleDownload} variant="outline">
              �� ダウンロード
            </Button>
            <Button onClick={handleUndo} variant="ghost" disabled={editHistory.length === 0}>
              ↩️ 元に戻す
            </Button>
            <Button variant="secondary">
              �� 編集を続ける
            </Button>
          </div>
        </div>
      )}

      {/* 編集履歴 */}
      {editHistory.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">編集履歴</h2>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {editHistory.map((image, index) => (
              <div key={index} className="flex-shrink-0">
                <img
                  src={image}
                  alt={`編集${index + 1}`}
                  className="w-20 h-20 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setEditedImage(image)}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};