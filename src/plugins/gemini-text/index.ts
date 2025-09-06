/**
 * Gemini Text Plugin
 * テキスト生成・翻訳・要約機能を提供
 */

export { TextGenerator } from './components/TextGenerator';
export { Translator } from './components/Translator';
export { Summarizer } from './components/Summarizer';
export { LanguageSelector } from './components/LanguageSelector';
export { TextGenerationService } from './services/text-generation.service';

export * from './types/text-generation';

// プラグイン情報
export const pluginInfo = {
  name: 'gemini-text',
  version: '1.0.0',
  description: 'Gemini APIを使用したテキスト生成・翻訳・要約機能',
  author: 'Flapbase Platform',
  license: 'Commercial',
  dependencies: ['@supabase/supabase-js'],
  features: [
    'Text Generation',
    'Translation',
    'Summarization',
    'Language Selection'
  ]
};
