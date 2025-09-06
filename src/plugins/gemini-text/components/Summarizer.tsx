import React, { useState } from 'react';
import { SummarizationRequest, TextGenerationResponse } from '../types/text-generation';
import { TextGenerationService } from '../services/text-generation.service';

interface SummarizerProps {
  onSummarize?: (response: TextGenerationResponse) => void;
  className?: string;
}

export const Summarizer: React.FC<SummarizerProps> = ({ 
  onSummarize, 
  className = '' 
}) => {
  const [text, setText] = useState('');
  const [style, setStyle] = useState<'basic' | 'detailed' | 'bullet-points' | 'brief'>('basic');
  const [language, setLanguage] = useState('ja');
  const [maxLength, setMaxLength] = useState(500);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [result, setResult] = useState<TextGenerationResponse | null>(null);

  const styleOptions = [
    { value: 'basic', label: '基本要約' },
    { value: 'detailed', label: '詳細要約' },
    { value: 'bullet-points', label: '箇条書き要約' },
    { value: 'brief', label: '短縮要約' }
  ];

  const handleSummarize = async () => {
    if (!text.trim()) return;

    setIsSummarizing(true);
    
    try {
      const service = new TextGenerationService();
      const response = await service.summarize({
        text,
        style,
        language,
        maxLength
      });

      setResult(response);
      onSummarize?.(response);
    } catch (error) {
      console.error('Summarization error:', error);
      const errorResponse: TextGenerationResponse = {
        success: false,
        text: '',
        mode: 'summarization',
        error: '要約に失敗しました'
      };
      setResult(errorResponse);
    } finally {
      setIsSummarizing(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      // 簡単なフィードバック
      const button = document.querySelector('[data-copy-button-summarizer]') as HTMLButtonElement;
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
        <h2 className="text-xl font-bold text-foreground">要約</h2>
        {result && result.success && (
          <button
            data-copy-button-summarizer
            onClick={() => copyToClipboard(result.text)}
            className="px-3 py-1 text-sm bg-muted text-muted-foreground rounded-md hover:bg-muted/80 transition-colors"
          >
            コピー
          </button>
        )}
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-foreground">要約するテキスト</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="要約したいテキストを入力してください..."
            className="w-full p-3 border border-input rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground"
            rows={6}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-foreground">要約スタイル</label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value as any)}
              className="w-full p-2 border border-input rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground"
            >
              {styleOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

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

        {style === 'brief' && (
          <div>
          <label className="block text-sm font-medium mb-2 text-foreground">
            最大文字数: {maxLength}
          </label>
            <input
              type="range"
              value={maxLength}
              onChange={(e) => setMaxLength(Number(e.target.value))}
              className="w-full"
              min="50"
              max="1000"
              step="50"
            />
          </div>
        )}

        <div className="bg-muted p-3 rounded-md">
          <h4 className="font-medium text-foreground mb-1">要約スタイル説明</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li><strong>基本要約:</strong> 重要なポイントを簡潔にまとめる</li>
            <li><strong>詳細要約:</strong> 主要な論点を網羅的に整理</li>
            <li><strong>箇条書き要約:</strong> ポイントを箇条書きで整理</li>
            <li><strong>短縮要約:</strong> 指定文字数以内で簡潔に</li>
          </ul>
        </div>

        <button
          onClick={handleSummarize}
          disabled={isSummarizing || !text.trim()}
          className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 disabled:bg-muted disabled:cursor-not-allowed"
        >
          {isSummarizing ? '要約中...' : '要約実行'}
        </button>

        {result && (
          <div className="mt-4 p-4 bg-muted rounded-md">
            <h3 className="font-medium mb-2 text-foreground">要約結果</h3>
            {result.success ? (
              <div className="whitespace-pre-wrap text-foreground">{result.text}</div>
            ) : (
              <p className="text-red-600">エラー: {result.error}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Summarizer;
