import React from 'react';
import { Badge } from '@/features/shared/ui/badge';
import { Input } from '@/features/shared/ui/input';
import { Settings2, ChevronDown, ChevronRight } from 'lucide-react';

interface StyleSettingsProps {
  showStyles: boolean;
  onToggleStyles: () => void;
  selectedStyle: string;
  onStyleChange: (style: string) => void;
  selectedAspectRatio: string;
  onAspectRatioChange: (ratio: string) => void;
  selectedQuality: string;
  onQualityChange: (quality: string) => void;
  selectedMood: string;
  onMoodChange: (mood: string) => void;
  negativePrompt: string;
  onNegativePromptChange: (prompt: string) => void;
  className?: string;
}

export const StyleSettings: React.FC<StyleSettingsProps> = ({
  showStyles,
  onToggleStyles,
  selectedStyle,
  onStyleChange,
  selectedAspectRatio,
  onAspectRatioChange,
  selectedQuality,
  onQualityChange,
  selectedMood,
  onMoodChange,
  negativePrompt,
  onNegativePromptChange,
  className = ''
}) => {
  // スタイルオプション
  const styleOptions = ["アニメ風", "リアル", "油絵", "水彩画", "ピクセルアート", "3Dレンダー", "スケッチ"];
  const aspectRatioOptions = ["1:1", "16:9", "9:16", "4:3", "3:4", "21:9"];
  const qualityOptions = ["高品質", "超高品質", "詳細", "シャープ", "美麗"];
  const moodOptions = ["幻想的", "ダーク", "明るい", "神秘的", "カラフル", "モノクロ", "温かい"];

  const toggleSelection = (
    current: string, 
    value: string, 
    setter: (value: string) => void
  ) => {
    setter(current === value ? "" : value);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* スタイル設定トグルボタン */}
      <button
        onClick={onToggleStyles}
        className="w-full flex items-center justify-center gap-2 text-muted-foreground hover:text-accent transition-smooth p-2 rounded-lg hover:bg-accent/5"
      >
        <Settings2 className="w-4 h-4" />
        <span className="text-xs">スタイル設定</span>
        {showStyles ? (
          <ChevronDown className="w-4 h-4 transition-transform duration-200" />
        ) : (
          <ChevronRight className="w-4 h-4 transition-transform duration-200" />
        )}
      </button>

      {/* 折りたたみ可能なスタイル設定エリア */}
      {showStyles && (
        <div className="space-y-4 p-4 glass-card border-accent/20 rounded-lg animate-in slide-in-from-top-2 duration-200">
          {/* スタイル選択 */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground">スタイル</label>
            <div className="flex flex-wrap gap-2">
              {styleOptions.map((style) => (
                <Badge
                  key={style}
                  variant={selectedStyle === style ? "default" : "secondary"}
                  className={`cursor-pointer transition-all hover:scale-105 ${
                    selectedStyle === style 
                      ? "bg-accent text-accent-foreground glow-effect" 
                      : "glass-card hover:border-accent/50"
                  }`}
                  onClick={() => toggleSelection(selectedStyle, style, onStyleChange)}
                >
                  {style}
                </Badge>
              ))}
            </div>
          </div>

          {/* アスペクト比選択 */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground">アスペクト比</label>
            <div className="flex flex-wrap gap-2">
              {aspectRatioOptions.map((ratio) => (
                <Badge
                  key={ratio}
                  variant={selectedAspectRatio === ratio ? "default" : "secondary"}
                  className={`cursor-pointer transition-all hover:scale-105 ${
                    selectedAspectRatio === ratio 
                      ? "bg-accent text-accent-foreground glow-effect" 
                      : "glass-card hover:border-accent/50"
                  }`}
                  onClick={() => toggleSelection(selectedAspectRatio, ratio, onAspectRatioChange)}
                >
                  {ratio}
                </Badge>
              ))}
            </div>
          </div>
          
          {/* 品質選択 */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground">品質</label>
            <div className="flex flex-wrap gap-2">
              {qualityOptions.map((quality) => (
                <Badge
                  key={quality}
                  variant={selectedQuality === quality ? "default" : "secondary"}
                  className={`cursor-pointer transition-all hover:scale-105 ${
                    selectedQuality === quality 
                      ? "bg-accent text-accent-foreground glow-effect" 
                      : "glass-card hover:border-accent/50"
                  }`}
                  onClick={() => toggleSelection(selectedQuality, quality, onQualityChange)}
                >
                  {quality}
                </Badge>
              ))}
            </div>
          </div>
          
          {/* ムード選択 */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground">ムード</label>
            <div className="flex flex-wrap gap-2">
              {moodOptions.map((mood) => (
                <Badge
                  key={mood}
                  variant={selectedMood === mood ? "default" : "secondary"}
                  className={`cursor-pointer transition-all hover:scale-105 ${
                    selectedMood === mood 
                      ? "bg-accent text-accent-foreground glow-effect" 
                      : "glass-card hover:border-accent/50"
                  }`}
                  onClick={() => toggleSelection(selectedMood, mood, onMoodChange)}
                >
                  {mood}
                </Badge>
              ))}
            </div>
          </div>
          
          {/* ネガティブプロンプト入力 */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground">除外したい要素</label>
            <Input 
              placeholder="例：ぼやけ、低品質、暗い..." 
              value={negativePrompt}
              onChange={(e) => onNegativePromptChange(e.target.value)}
              className="glass-card border-accent/30" 
            />
          </div>
        </div>
      )}
    </div>
  );
};
