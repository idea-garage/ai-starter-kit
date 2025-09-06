import React, { useState } from 'react';
import { TranslationRequest, TextGenerationResponse } from '../types/text-generation';
import { TextGenerationService } from '../services/text-generation.service';

interface TranslatorProps {
  onTranslate?: (response: TextGenerationResponse) => void;
  className?: string;
}

export const Translator: React.FC<TranslatorProps> = ({ 
  onTranslate, 
  className = '' 
}) => {
  const [text, setText] = useState('');
  const [sourceLanguage, setSourceLanguage] = useState('ja');
  const [targetLanguage, setTargetLanguage] = useState('en');
  const [isTranslating, setIsTranslating] = useState(false);
  const [result, setResult] = useState<TextGenerationResponse | null>(null);

  const languages = [
    { code: 'ja', name: '日本語' },
    { code: 'en', name: 'English' },
    { code: 'zh', name: '中文' },
    { code: 'ko', name: '한국어' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'de', name: 'Deutsch' },
    { code: 'it', name: 'Italiano' }
  ];

  const handleTranslate = async () => {
    if (!text.trim()) return;

    setIsTranslating(true);
    
    try {
      const service = new TextGenerationService();
      const response = await service.translate({
        text,
        sourceLanguage,
        targetLanguage
      });

      setResult(response);
      onTranslate?.(response);
    } catch (error) {
      console.error('Translation error:', error);
      const errorResponse: TextGenerationResponse = {
        success: false,
        text: '',
        mode: 'translation',
        error: '翻訳に失敗しました'
      };
      setResult(errorResponse);
    } finally {
      setIsTranslating(false);
    }
  };

  const swapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      // 簡単なフィードバック
      const button = document.querySelector('[data-copy-button-translator]') as HTMLButtonElement;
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
        <h2 className="text-xl font-bold text-foreground">翻訳</h2>
        {result && result.success && (
          <button
            data-copy-button-translator
            onClick={() => copyToClipboard(result.text)}
            className="px-3 py-1 text-sm bg-muted text-muted-foreground rounded-md hover:bg-muted/80 transition-colors"
          >
            コピー
          </button>
        )}
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-foreground">翻訳するテキスト</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="翻訳したいテキストを入力してください..."
            className="w-full p-3 border border-input rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground"
            rows={4}
          />
        </div>

        <div className="flex items-center gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-2 text-foreground">翻訳元言語</label>
            <select
              value={sourceLanguage}
              onChange={(e) => setSourceLanguage(e.target.value)}
              className="w-full p-2 border border-input rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground"
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={swapLanguages}
            className="mt-6 p-2 text-gray-600 hover:text-gray-800"
            title="言語を入れ替え"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </button>

          <div className="flex-1">
            <label className="block text-sm font-medium mb-2 text-foreground">翻訳先言語</label>
            <select
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value)}
              className="w-full p-2 border border-input rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground"
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handleTranslate}
          disabled={isTranslating || !text.trim()}
          className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 disabled:bg-muted disabled:cursor-not-allowed"
        >
          {isTranslating ? '翻訳中...' : '翻訳実行'}
        </button>

        {result && (
          <div className="mt-4 p-4 bg-muted rounded-md">
            <h3 className="font-medium mb-2 text-foreground">翻訳結果</h3>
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

export default Translator;
