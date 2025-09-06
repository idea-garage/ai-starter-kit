/**
 * Text-to-Speech プロンプトテンプレート
 */

export const TTS_PROMPTS = {
  // 基本TTS
  basic: (text: string, voice: string = 'default', language: string = 'ja') => {
    const languageInstruction = language === 'ja' 
      ? '日本語で自然な音声を生成してください。'
      : `Please generate natural speech in ${language}.`;
    
    return `${languageInstruction}

以下のテキストを音声に変換してください：

テキスト: ${text}
音声設定:
- 音声: ${voice}
- 言語: ${language}

音声生成の要件：
- 自然で流暢な発音
- 適切なイントネーション
- 聞き取りやすい速度
- 感情豊かな表現

音声データを生成してください。`;

  },

  // 感情付きTTS
  emotional: (text: string, emotion: string, voice: string = 'default', language: string = 'ja') => {
    const languageInstruction = language === 'ja' 
      ? '日本語で自然な音声を生成してください。'
      : `Please generate natural speech in ${language}.`;
    
    const emotionInstructions = {
      'happy': '明るく楽しいトーンで',
      'sad': '悲しげで落ち着いたトーンで',
      'angry': '怒りを込めた強いトーンで',
      'calm': '穏やかで落ち着いたトーンで',
      'excited': '興奮した活発なトーンで',
      'serious': '真剣で重々しいトーンで'
    };

    const emotionInstruction = emotionInstructions[emotion as keyof typeof emotionInstructions] || '自然なトーンで';

    return `${languageInstruction}

以下のテキストを${emotionInstruction}音声に変換してください：

テキスト: ${text}
音声設定:
- 音声: ${voice}
- 言語: ${language}
- 感情: ${emotion}

音声生成の要件：
- ${emotionInstruction}
- 自然で流暢な発音
- 適切なイントネーション
- 感情に合った表現

音声データを生成してください。`;

  },

  // 速度調整TTS
  speedAdjusted: (text: string, speed: number, voice: string = 'default', language: string = 'ja') => {
    const languageInstruction = language === 'ja' 
      ? '日本語で自然な音声を生成してください。'
      : `Please generate natural speech in ${language}.`;
    
    const speedDescription = speed < 0.8 ? 'ゆっくりと' : speed > 1.2 ? '速く' : '通常の速度で';

    return `${languageInstruction}

以下のテキストを${speedDescription}音声に変換してください：

テキスト: ${text}
音声設定:
- 音声: ${voice}
- 言語: ${language}
- 速度: ${speed}x

音声生成の要件：
- ${speedDescription}話す
- 自然で流暢な発音
- 適切なイントネーション
- 聞き取りやすい発音

音声データを生成してください。`;

  }
};

export default TTS_PROMPTS;
