/**
 * テキスト生成関連の型定義
 */

export interface TextGenerationRequest {
  prompt: string;
  mode: 'text-generation' | 'translation' | 'summarization';
  language?: string;
  targetLanguage?: string;
  maxTokens?: number;
  temperature?: number;
}

export interface TextGenerationResponse {
  success: boolean;
  text: string;
  originalText?: string;
  mode: string;
  language?: string;
  targetLanguage?: string;
  error?: string;
}

export interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
}

export interface TranslationRequest {
  text: string;
  sourceLanguage: string;
  targetLanguage: string;
}

export interface SummarizationRequest {
  text: string;
  language: string;
  maxLength?: number;
  style?: 'brief' | 'detailed' | 'bullet-points';
}

export interface TextGenerationSettings {
  defaultLanguage: string;
  maxTokens: number;
  temperature: number;
  enableHistory: boolean;
}
