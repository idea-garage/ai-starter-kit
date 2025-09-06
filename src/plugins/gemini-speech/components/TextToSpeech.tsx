import React, { useState, useRef } from 'react';
import { TextToSpeechRequest, SpeechGenerationResponse } from '../types/speech-generation';
import { SpeechGenerationService } from '../services/speech-generation.service';
import { DEFAULT_VOICE, AVAILABLE_VOICES } from '../constants/voices';
import { VoiceSelector } from './VoiceSelector';

interface TextToSpeechProps {
  onGenerate?: (response: SpeechGenerationResponse) => void;
  className?: string;
}

export const TextToSpeech: React.FC<TextToSpeechProps> = ({ 
  onGenerate, 
  className = '' 
}) => {
  const [text, setText] = useState('');
  const [voice, setVoice] = useState(DEFAULT_VOICE);
  const [language, setLanguage] = useState('ja');
  const [speed, setSpeed] = useState(1.0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<SpeechGenerationResponse | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // PCMデータをWAV形式に変換
  const convertPCMToWAV = (audioData: string) => {
    // Base64デコード
    const binaryString = atob(audioData);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    // PCMデータをWAVヘッダー付きに変換
    const sampleRate = 24000; // Gemini TTSのサンプルレート
    const numChannels = 1;
    const bitsPerSample = 16;
    const dataLength = bytes.length;
    const wavLength = 44 + dataLength;

    const wavBuffer = new ArrayBuffer(wavLength);
    const view = new DataView(wavBuffer);

    // WAVヘッダーを書き込み
    const writeString = (offset: number, string: string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };

    writeString(0, 'RIFF');
    view.setUint32(4, wavLength - 8, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * numChannels * bitsPerSample / 8, true);
    view.setUint16(32, numChannels * bitsPerSample / 8, true);
    view.setUint16(34, bitsPerSample, true);
    writeString(36, 'data');
    view.setUint32(40, dataLength, true);

    // PCMデータをコピー
    const wavBytes = new Uint8Array(wavBuffer);
    for (let i = 0; i < dataLength; i++) {
      wavBytes[44 + i] = bytes[i];
    }

    return new Blob([wavBuffer], { type: 'audio/wav' });
  };

  // PCMデータをWAV形式に変換して再生
  const playAudio = async (audioData: string) => {
    try {
      const blob = convertPCMToWAV(audioData);
      const audioUrl = URL.createObjectURL(blob);
      
      if (audioRef.current) {
        audioRef.current.src = audioUrl;
        audioRef.current.play();
      }
    } catch (error) {
      console.error('音声再生エラー:', error);
    }
  };

  // 音声ファイルをダウンロード
  const downloadAudio = (audioData: string) => {
    try {
      const blob = convertPCMToWAV(audioData);
      const url = URL.createObjectURL(blob);
      
      // ファイル名を生成（現在時刻 + 音声名）
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const voiceName = AVAILABLE_VOICES.find(v => v.id === voice)?.name || 'unknown';
      const filename = `tts-${voiceName}-${timestamp}.wav`;
      
      // ダウンロードリンクを作成
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // URLを解放
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('ダウンロードエラー:', error);
    }
  };

  const handleGenerate = async () => {
    if (!text.trim()) return;

    setIsGenerating(true);
    
    try {
      const service = new SpeechGenerationService();
      const response = await service.textToSpeech({
        text,
        voice,
        language,
        speed
      });

      setResult(response);
      onGenerate?.(response);
      
      // 音声データがある場合は自動再生
      if (response.success && response.audioData) {
        await playAudio(response.audioData);
      }
    } catch (error) {
      console.error('TTS error:', error);
      const errorResponse: SpeechGenerationResponse = {
        success: false,
        mode: 'tts',
        error: '音声生成に失敗しました'
      };
      setResult(errorResponse);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className={`p-6 bg-card rounded-lg shadow-md ${className}`}>
      <h2 className="text-xl font-bold mb-4 text-foreground">Text-to-Speech</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-foreground">テキスト</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="音声に変換したいテキストを入力してください..."
            className="w-full p-3 border border-input rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground"
            rows={4}
          />
        </div>

        <div className="grid grid-cols-1 gap-4">
          <VoiceSelector
            value={voice}
            onChange={setVoice}
            language={language}
            label="音声選択"
            showGenderFilter={true}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">

          <div>
            <label className="block text-sm font-medium mb-2 text-foreground">言語</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full p-2 border border-input rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground"
            >
              <option value="ja">日本語</option>
              <option value="en">English</option>
              <option value="zh">中文</option>
              <option value="ko">한국어</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-foreground">
            速度: {speed}x
          </label>
          <input
            type="range"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full"
            min="0.5"
            max="2.0"
            step="0.1"
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating || !text.trim()}
          className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 disabled:bg-muted disabled:cursor-not-allowed"
        >
          {isGenerating ? '音声生成中...' : '音声生成'}
        </button>

        {result && (
          <div className="mt-4 p-4 bg-muted rounded-md">
            <h3 className="font-medium mb-2 text-foreground">生成結果</h3>
            {result.success ? (
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  音声長: {result.duration}秒
                </p>
                <div className="space-y-2">
                  <audio ref={audioRef} controls className="w-full">
                    お使いのブラウザは音声再生をサポートしていません。
                  </audio>
                  <div className="flex gap-2">
                    <button
                      onClick={() => result.audioData && playAudio(result.audioData)}
                      className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
                    >
                      再生
                    </button>
                    <button
                      onClick={() => result.audioData && downloadAudio(result.audioData)}
                      className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90"
                    >
                      ダウンロード
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-red-600">エラー: {result.error}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TextToSpeech;
