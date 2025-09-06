/**
 * 音声生成サービス
 * Supabase Edge Function経由でGemini APIを呼び出し
 * エッジファンクション呼び出しは専用クライアントを使用
 */

import { 
  TextToSpeechRequest, 
  SpeechToTextRequest, 
  SpeechGenerationResponse 
} from '../types/speech-generation';
import { GeminiSpeechEdgeFunction } from './edge-function';

export class SpeechGenerationService {
  private edgeFunction: GeminiSpeechEdgeFunction;

  constructor() {
    this.edgeFunction = new GeminiSpeechEdgeFunction();
  }

  /**
   * Text-to-Speech (TTS)
   */
  async textToSpeech(request: TextToSpeechRequest): Promise<SpeechGenerationResponse> {
    try {
      const data = await this.edgeFunction.invoke({
        mode: 'tts',
        text: request.text,
        voice: request.voice,
        language: request.language,
        speed: request.speed,
        pitch: request.pitch,
        volume: request.volume
      });

      return data;

    } catch (error) {
      console.error('TTS error:', error);
      return {
        success: false,
        mode: 'tts',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Speech-to-Text (STT)
   */
  async speechToText(request: SpeechToTextRequest): Promise<SpeechGenerationResponse> {
    try {
      const data = await this.edgeFunction.invoke({
        mode: 'stt',
        audioData: request.audioData,
        language: request.language,
        format: request.format,
        sampleRate: request.sampleRate
      });

      return data;

    } catch (error) {
      console.error('STT error:', error);
      return {
        success: false,
        mode: 'stt',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * 音声プレビュー（短縮版TTS）
   */
  async previewVoice(text: string, voice: string, language: string = 'ja'): Promise<SpeechGenerationResponse> {
    return this.textToSpeech({
      text: text.substring(0, 50), // 短縮版
      voice,
      language
    });
  }

  /**
   * 音声ファイルのアップロードと処理
   */
  async uploadAndTranscribe(audioBlob: Blob, language: string): Promise<SpeechGenerationResponse> {
    try {
      // 音声ファイルをbase64に変換（安全な方法）
      const arrayBuffer = await audioBlob.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      
      // チャンクに分けて変換（大きな配列を安全に処理）
      let binaryString = '';
      const chunkSize = 8192; // 8KB chunks
      
      for (let i = 0; i < uint8Array.length; i += chunkSize) {
        const chunk = uint8Array.slice(i, i + chunkSize);
        binaryString += String.fromCharCode(...chunk);
      }
      
      const base64Audio = btoa(binaryString);

      const data = await this.edgeFunction.invoke({
        mode: 'stt',
        audioData: base64Audio,
        language
      });

      return data;

    } catch (error) {
      console.error('Upload and transcribe error:', error);
      return {
        success: false,
        mode: 'stt',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * ストリーミング対応のTTS
   */
  async textToSpeechStream(
    request: TextToSpeechRequest,
    onChunk?: (audioChunk: ArrayBuffer) => void
  ): Promise<SpeechGenerationResponse> {
    try {
      const data = await this.edgeFunction.invoke({
        mode: 'tts-stream',
        text: request.text,
        voice: request.voice,
        language: request.language,
        speed: request.speed,
        onChunk
      });

      return data;

    } catch (error) {
      console.error('Streaming TTS error:', error);
      return {
        success: false,
        mode: 'tts',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }
}

export default SpeechGenerationService;
