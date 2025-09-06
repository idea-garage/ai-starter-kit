/**
 * Speech-to-Text プロンプトテンプレート
 */

export const STT_PROMPTS = {
  // 基本STT
  basic: (language: string = 'ja') => {
    const languageInstruction = language === 'ja' 
      ? '日本語の音声を正確にテキストに変換してください。'
      : `Please accurately transcribe the speech in ${language}.`;
    
    return `${languageInstruction}

音声認識の要件：
- 正確な文字起こし
- 句読点の適切な配置
- 話者の意図を正確に反映
- 音声の品質に関わらず最善の結果を提供

音声データをテキストに変換してください。`;

  },

  // 詳細STT（句読点、感情等を含む）
  detailed: (language: string = 'ja') => {
    const languageInstruction = language === 'ja' 
      ? '日本語の音声を詳細にテキストに変換してください。'
      : `Please transcribe the speech in ${language} with detailed information.`;
    
    return `${languageInstruction}

詳細音声認識の要件：
- 正確な文字起こし
- 適切な句読点の配置
- 話者の感情やトーンを表現
- 間（沈黙）の表現
- 話者の意図を正確に反映
- 音声の品質に関わらず最善の結果を提供

音声データを詳細なテキストに変換してください。`;

  },

  // 会議・講演用STT
  meeting: (language: string = 'ja') => {
    const languageInstruction = language === 'ja' 
      ? '日本語の会議・講演音声をテキストに変換してください。'
      : `Please transcribe the meeting/speech in ${language}.`;
    
    return `${languageInstruction}

会議・講演音声認識の要件：
- 正確な文字起こし
- 話者の区別（可能な場合）
- 適切な句読点の配置
- 専門用語の正確な表記
- 話者の意図を正確に反映
- 複数話者の場合の区別

音声データを会議・講演用テキストに変換してください。`;

  },

  // ノイズ除去STT
  noiseReduced: (language: string = 'ja') => {
    const languageInstruction = language === 'ja' 
      ? 'ノイズの多い日本語音声をテキストに変換してください。'
      : `Please transcribe the noisy speech in ${language}.`;
    
    return `${languageInstruction}

ノイズ除去音声認識の要件：
- ノイズを除去して正確な文字起こし
- 話者の意図を推測して補完
- 適切な句読点の配置
- 不明瞭な部分は[不明瞭]と表記
- 最善の結果を提供

ノイズの多い音声データをテキストに変換してください。`;

  }
};

export default STT_PROMPTS;
