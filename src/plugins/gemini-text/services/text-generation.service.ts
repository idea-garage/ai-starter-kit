/**
 * テキスト生成サービス
 * Supabase Edge Function経由でGemini APIを呼び出し
 * エッジファンクション呼び出しは専用クライアントを使用
 */

import { 
  TextGenerationRequest, 
  TextGenerationResponse, 
  TranslationRequest, 
  SummarizationRequest 
} from '../types/text-generation';
import { GeminiTextEdgeFunction } from './edge-function';

export class TextGenerationService {
  private edgeFunction: GeminiTextEdgeFunction;

  constructor() {
    this.edgeFunction = new GeminiTextEdgeFunction();
  }

  /**
   * テキスト生成
   */
  async generateText(request: TextGenerationRequest): Promise<TextGenerationResponse> {
    try {
      const data = await this.edgeFunction.invoke({
        mode: 'text-generation',
        prompt: request.prompt,
        language: request.language,
        maxTokens: request.maxTokens,
        temperature: request.temperature
      });

      return data;

    } catch (error) {
      console.error('Text generation error:', error);
      return {
        success: false,
        text: '',
        mode: request.mode,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * 翻訳
   */
  async translate(request: TranslationRequest): Promise<TextGenerationResponse> {
    try {
      const data = await this.edgeFunction.invoke({
        mode: 'translation',
        text: request.text,
        sourceLanguage: request.sourceLanguage,
        targetLanguage: request.targetLanguage
      });

      return data;

    } catch (error) {
      console.error('Translation error:', error);
      return {
        success: false,
        text: '',
        mode: 'translation',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * 要約
   */
  async summarize(request: SummarizationRequest): Promise<TextGenerationResponse> {
    try {
      const data = await this.edgeFunction.invoke({
        mode: 'summarization',
        text: request.text,
        style: request.style,
        language: request.language,
        maxLength: request.maxLength
      });

      return data;

    } catch (error) {
      console.error('Summarization error:', error);
      return {
        success: false,
        text: '',
        mode: 'summarization',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * ストリーミング対応のテキスト生成
   */
  async generateTextStream(
    request: TextGenerationRequest,
    onChunk?: (chunk: string) => void
  ): Promise<TextGenerationResponse> {
    try {
      const data = await this.edgeFunction.invoke({
        mode: 'text-generation-stream',
        prompt: request.prompt,
        language: request.language,
        maxTokens: request.maxTokens,
        temperature: request.temperature,
        onChunk
      });

      return data;

    } catch (error) {
      console.error('Streaming text generation error:', error);
      return {
        success: false,
        text: '',
        mode: request.mode,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }
}

export default TextGenerationService;
