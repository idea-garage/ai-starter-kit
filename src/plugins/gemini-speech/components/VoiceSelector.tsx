import React, { useState, useEffect } from 'react';
import { AVAILABLE_VOICES, VoiceOption, getVoicesByGender } from '../constants/voices';

interface VoiceSelectorProps {
  value: string;
  onChange: (value: string) => void;
  language?: string;
  label?: string;
  className?: string;
  disabled?: boolean;
  showGenderFilter?: boolean;
}

export const VoiceSelector: React.FC<VoiceSelectorProps> = ({
  value,
  onChange,
  language = 'ja',
  label = '音声',
  className = '',
  disabled = false,
  showGenderFilter = true
}) => {
  const [selectedGender, setSelectedGender] = useState<'all' | 'male' | 'female'>('all');
  const [filteredVoices, setFilteredVoices] = useState<VoiceOption[]>(AVAILABLE_VOICES);

  // 性別フィルタリング
  useEffect(() => {
    if (selectedGender === 'all') {
      setFilteredVoices(AVAILABLE_VOICES);
    } else {
      setFilteredVoices(getVoicesByGender(selectedGender));
    }
  }, [selectedGender]);

  // 音声変更時の処理
  const handleVoiceChange = (voiceId: string) => {
    onChange(voiceId);
  };

  // 性別変更時の処理
  const handleGenderChange = (gender: 'all' | 'male' | 'female') => {
    setSelectedGender(gender);
    // 現在選択されている音声が新しい性別に含まれない場合は、最初の音声を選択
    if (gender !== 'all') {
      const voicesForGender = getVoicesByGender(gender);
      if (voicesForGender.length > 0 && !voicesForGender.find(v => v.id === value)) {
        onChange(voicesForGender[0].id);
      }
    }
  };

  return (
    <div className={className}>
      <label className="block text-sm font-medium mb-2">
        {label}
      </label>
      
      {/* 性別フィルター */}
      {showGenderFilter && (
        <div className="mb-3">
          <label className="block text-xs text-muted-foreground mb-1">性別</label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handleGenderChange('all')}
              className={`px-3 py-1 text-xs rounded-md transition-colors ${
                selectedGender === 'all'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
              disabled={disabled}
            >
              すべて
            </button>
            <button
              type="button"
              onClick={() => handleGenderChange('female')}
              className={`px-3 py-1 text-xs rounded-md transition-colors ${
                selectedGender === 'female'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
              disabled={disabled}
            >
              女性
            </button>
            <button
              type="button"
              onClick={() => handleGenderChange('male')}
              className={`px-3 py-1 text-xs rounded-md transition-colors ${
                selectedGender === 'male'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
              disabled={disabled}
            >
              男性
            </button>
          </div>
        </div>
      )}

      {/* 音声選択 */}
      <select
        value={value}
        onChange={(e) => handleVoiceChange(e.target.value)}
        disabled={disabled}
        className="w-full p-2 border border-input rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground disabled:bg-muted disabled:cursor-not-allowed"
      >
        {filteredVoices.map(voice => (
          <option key={voice.id} value={voice.id}>
            {voice.name} ({voice.gender === 'female' ? '女性' : '男性'}) - {voice.description}
          </option>
        ))}
      </select>
      
      {/* 選択された音声の詳細表示 */}
      {value && (
        <div className="mt-2 p-2 bg-muted/50 rounded-md">
          <div className="text-xs text-muted-foreground">
            {(() => {
              const selectedVoice = AVAILABLE_VOICES.find(v => v.id === value);
              return selectedVoice ? (
                <>
                  <div className="font-medium">{selectedVoice.name}</div>
                  <div>{selectedVoice.description}</div>
                </>
              ) : null;
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceSelector;
