/**
 * 要約プロンプトテンプレート
 */

export const SUMMARIZATION_PROMPTS = {
  // 基本要約
  basic: (text: string, language: string = 'ja') => {
    const languageInstruction = language === 'ja' 
      ? '日本語で回答してください。'
      : `Please respond in ${language}.`;
    
    return `${languageInstruction}

以下のテキストを要約してください：

${text}

要約の要件：
- 重要なポイントを簡潔にまとめる
- 原文の意味を正確に保持する
- 読みやすく整理された形にする
- 不要な詳細は省略する

要約結果：`;

  },

  // 詳細要約
  detailed: (text: string, language: string = 'ja') => {
    const languageInstruction = language === 'ja' 
      ? '日本語で回答してください。'
      : `Please respond in ${language}.`;
    
    return `${languageInstruction}

以下のテキストを詳細に要約してください：

${text}

詳細要約の要件：
- 主要な論点を網羅する
- 重要な具体例やデータを含める
- 構造化された形で整理する
- 原文の詳細を適切に保持する

詳細要約結果：`;

  },

  // 箇条書き要約
  bulletPoints: (text: string, language: string = 'ja') => {
    const languageInstruction = language === 'ja' 
      ? '日本語で回答してください。'
      : `Please respond in ${language}.`;
    
    return `${languageInstruction}

以下のテキストを箇条書きで要約してください：

${text}

箇条書き要約の要件：
- 重要なポイントを箇条書きで整理する
- 各項目は簡潔で明確にする
- 論理的な順序で並べる
- 必要に応じて階層構造を使用する

箇条書き要約結果：`;

  },

  // 短縮要約
  brief: (text: string, maxLength: number = 100, language: string = 'ja') => {
    const languageInstruction = language === 'ja' 
      ? '日本語で回答してください。'
      : `Please respond in ${language}.`;
    
    return `${languageInstruction}

以下のテキストを${maxLength}文字以内で要約してください：

${text}

短縮要約の要件：
- ${maxLength}文字以内に収める
- 最も重要なポイントのみを含める
- 簡潔で分かりやすい表現にする
- 原文の核心を捉える

短縮要約結果：`;

  }
};

export default SUMMARIZATION_PROMPTS;
