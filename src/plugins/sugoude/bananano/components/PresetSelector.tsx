import React from 'react';
import { Badge } from './ui/index';

export interface PresetOption {
  id: string;
  label: string;
  prompt: string;
  category: string;
  description?: string;
  tags?: string[];
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface PresetSelectorProps {
  title: string;
  presets: PresetOption[];
  selectedPresets: string[];
  onPresetToggle: (preset: string) => void;
  maxSelections?: number;
  className?: string;
  showDescription?: boolean;
}

export const PresetSelector: React.FC<PresetSelectorProps> = ({
  title,
  presets,
  selectedPresets,
  onPresetToggle,
  maxSelections,
  className = "",
  showDescription = false
}) => {
  const handlePresetClick = (preset: string) => {
    if (maxSelections && selectedPresets.length >= maxSelections && !selectedPresets.includes(preset)) {
      return; // 最大選択数に達している場合は追加不可
    }
    onPresetToggle(preset);
  };

  return (
    <div className={`space-y-3 ${className}`}>
      <h3 className="text-sm font-medium text-gray-700">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => {
          const isSelected = selectedPresets.includes(preset.label);
          return (
            <div
              key={preset.id}
              title={showDescription ? preset.description : undefined}
            >
              <Badge
                variant={isSelected ? "default" : "secondary"}
                className={`cursor-pointer transition-all hover:scale-105 ${
                  isSelected 
                    ? "bg-violet-500 text-white shadow-lg shadow-violet-500/50" 
                    : "bg-gray-50 border-gray-300 hover:bg-gray-200 hover:border-gray-400 text-gray-700"
                }`}
                onClick={() => handlePresetClick(preset.label)}
              >
                {preset.label}
              </Badge>
            </div>
          );
        })}
      </div>
      {maxSelections && (
        <p className="text-xs text-gray-500">
          最大{maxSelections}個まで選択可能
        </p>
      )}
    </div>
  );
};