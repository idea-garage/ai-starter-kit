import React, { useState } from 'react';
import { TextGenerationRequest, TextGenerationResponse } from '../types/text-generation';
import { TextGenerationService } from '../services/text-generation.service';

interface TextGeneratorProps {
  onGenerate?: (response: TextGenerationResponse) => void;
  className?: string;
}

export const TextGenerator: React.FC<TextGeneratorProps> = ({ 
  onGenerate, 
  className = '' 
}) => {
  const [prompt, setPrompt] = useState('');
  const [language, setLanguage] = useState('ja');
  const [maxTokens, setMaxTokens] = useState(2048);
  const [temperature, setTemperature] = useState(0.7);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<TextGenerationResponse | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    
    try {
      const service = new TextGenerationService();
      const response = await service.generateText({
        prompt,
        mode: 'text-generation',
        language,
        maxTokens,
        temperature
      });

      setResult(response);
      onGenerate?.(response);
    } catch (error) {
      console.error('Generation error:', error);
      const errorResponse: TextGenerationResponse = {
        success: false,
        text: '',
        mode: 'text-generation',
        error: '生成に失敗しました'
      };
      setResult(errorResponse);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      // 簡単なフィードバック
      const button = document.querySelector('[data-copy-button]') as HTMLButtonElement;
      if (button) {
        const originalText = button.textContent;
        button.textContent = 'コピー済み!';
        setTimeout(() => {
          button.textContent = originalText;
        }, 1000);
      }
    } catch (error) {
      console.error('コピーに失敗しました:', error);
    }
  };

  return (
    <div className={`p-6 bg-card rounded-lg shadow-md ${className}`}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-foreground">テキスト生成</h2>
        {result && result.success && (
          <button
            data-copy-button
            onClick={() => copyToClipboard(result.text)}
            className="px-3 py-1 text-sm bg-muted text-muted-foreground rounded-md hover:bg-muted/80 transition-colors"
          >
            コピー
          </button>
        )}
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-foreground">プロンプト</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="生成したいテキストの内容を入力してください..."
            className="w-full p-3 border border-input rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground"
            rows={4}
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

          <div>
            <label className="block text-sm font-medium mb-2 text-foreground">最大トークン数</label>
            <input
              type="number"
              value={maxTokens}
              onChange={(e) => setMaxTokens(Number(e.target.value))}
              className="w-full p-2 border border-input rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground"
              min="100"
              max="4096"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-foreground">
            創造性 (Temperature): {temperature}
          </label>
          <input
            type="range"
            value={temperature}
            onChange={(e) => setTemperature(Number(e.target.value))}
            className="w-full"
            min="0"
            max="1"
            step="0.1"
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating || !prompt.trim()}
          className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 disabled:bg-muted disabled:cursor-not-allowed"
        >
          {isGenerating ? '生成中...' : 'テキスト生成'}
        </button>

        {result && (
          <div className="mt-4 p-4 bg-muted rounded-md">
            <h3 className="font-medium mb-2 text-foreground">生成結果</h3>
            {result.success ? (
              <p className="whitespace-pre-wrap text-foreground">{result.text}</p>
            ) : (
              <p className="text-red-600">エラー: {result.error}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TextGenerator;
