import { supabase } from '../../base/services/supabase.service';

/**
 * Gemini Speech エッジファンクション呼び出し
 * シンプルな統一インターフェース
 */
export class GeminiSpeechEdgeFunction {
  /**
   * エッジファンクション呼び出し（統一メソッド）
   */
  async invoke(params: any) {
    try {
      const { data, error } = await supabase.functions.invoke('gemini-speech', {
        body: params
      });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Edge function error:', error);
      throw error;
    }
  }
}

export default GeminiSpeechEdgeFunction;
