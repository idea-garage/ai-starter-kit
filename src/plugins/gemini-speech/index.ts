/**
 * Gemini Speech Plugin
 * TTS (Text-to-Speech) と STT (Speech-to-Text) 機能を提供
 */

export { TextToSpeech } from './components/TextToSpeech';
export { SpeechToText } from './components/SpeechToText';
export { VoiceSelector } from './components/VoiceSelector';
export { SpeechGenerationService } from './services/speech-generation.service';

export * from './types/speech-generation';

// プラグイン情報
export const pluginInfo = {
  name: 'gemini-speech',
  version: '1.0.0',
  description: 'Gemini APIを使用した音声合成・認識機能',
  author: 'Flapbase Platform',
  license: 'Commercial',
  dependencies: ['@supabase/supabase-js'],
  features: [
    'Text-to-Speech (TTS)',
    'Speech-to-Text (STT)', 
    'Voice Selection',
    'Multi-language Support'
  ]
};
