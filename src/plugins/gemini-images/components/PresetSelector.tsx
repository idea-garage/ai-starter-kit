import React from 'react';
import { Badge } from './ui/index';
import { useGeminiImageTheme } from './GeminiImageThemeProvider';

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
  const theme = useGeminiImageTheme();

  const handlePresetClick = (preset: string) => {
    if (maxSelections && selectedPresets.length >= maxSelections && !selectedPresets.includes(preset)) {
      return; // 最大選択数に達している場合は追加不可
    }
    onPresetToggle(preset);
  };

  return (
    <div className={`${theme.layout.spacing.md} ${className}`}>
      <h3 className={`${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} ${theme.colors.text.secondary}`}>{title}</h3>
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
                    ? `bg-${theme.colors.primary} text-white shadow-lg shadow-${theme.colors.primary}/50` 
                    : `${theme.colors.background.secondary} border-${theme.colors.border.secondary} hover:${theme.colors.background.tertiary} hover:border-${theme.colors.border.primary} ${theme.colors.text.secondary}`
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
        <p className={`${theme.typography.fontSize.xs} ${theme.colors.text.muted}`}>
          最大{maxSelections}個まで選択可能
        </p>
      )}
    </div>
  );
};