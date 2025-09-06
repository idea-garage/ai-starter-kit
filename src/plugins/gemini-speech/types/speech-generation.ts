/**
 * 音声生成・認識の型定義
 */

// TTS (Text-to-Speech) リクエスト
export interface TextToSpeechRequest {
  text: string;
  voice?: string;
  language?: string;
  speed?: number; // 0.5 - 2.0
  pitch?: number; // 0.5 - 2.0
  volume?: number; // 0.0 - 1.0
}

// STT (Speech-to-Text) リクエスト
export interface SpeechToTextRequest {
  audioData: string; // Base64 encoded audio
  language?: string;
  format?: 'wav' | 'mp3' | 'ogg' | 'webm';
  sampleRate?: number;
}

// 音声生成・認識レスポンス
export interface SpeechGenerationResponse {
  success: boolean;
  audioData?: string; // Base64 encoded audio (TTS)
  text?: string; // Transcribed text (STT)
  mode: 'tts' | 'stt';
  language?: string;
  voice?: string;
  duration?: number; // Audio duration in seconds
  error?: string;
}

// 音声設定
export interface VoiceConfig {
  id: string;
  name: string;
  language: string;
  gender: 'male' | 'female' | 'neutral';
  description: string;
}

// 言語設定
export interface LanguageConfig {
  code: string;
  name: string;
  nativeName: string;
  supportedVoices: string[];
}

// TTS オプション
export interface TTSOptions {
  voice: string;
  speed: number;
  pitch: number;
  volume: number;
}

// STT オプション
export interface STTOptions {
  language: string;
  format: string;
  sampleRate: number;
}
