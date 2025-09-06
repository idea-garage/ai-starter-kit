/**
 * 翻訳プロンプトテンプレート
 */

export const TRANSLATION_PROMPTS = {
  // 基本翻訳
  basic: (text: string, sourceLanguage: string, targetLanguage: string) => {
    const languageNames = {
      'ja': '日本語',
      'en': '英語',
      'zh': '中国語',
      'ko': '韓国語',
      'es': 'スペイン語',
      'fr': 'フランス語',
      'de': 'ドイツ語',
      'it': 'イタリア語',
      'pt': 'ポルトガル語',
      'ru': 'ロシア語'
    };

    const sourceName = languageNames[sourceLanguage as keyof typeof languageNames] || sourceLanguage;
    const targetName = languageNames[targetLanguage as keyof typeof languageNames] || targetLanguage;

    return `以下の${sourceName}のテキストを${targetName}に翻訳してください。

原文：
${text}

翻訳の要件：
- 自然で流暢な翻訳にする
- 原文の意味を正確に伝える
- 文化的なニュアンスを考慮する
- 専門用語は適切に翻訳する

翻訳結果：`;

  },

  // ビジネス文書翻訳
  business: (text: string, sourceLanguage: string, targetLanguage: string) => {
    const languageNames = {
      'ja': '日本語',
      'en': '英語',
      'zh': '中国語',
      'ko': '韓国語',
      'es': 'スペイン語',
      'fr': 'フランス語',
      'de': 'ドイツ語',
      'it': 'イタリア語',
      'pt': 'ポルトガル語',
      'ru': 'ロシア語'
    };

    const sourceName = languageNames[sourceLanguage as keyof typeof languageNames] || sourceLanguage;
    const targetName = languageNames[targetLanguage as keyof typeof languageNames] || targetLanguage;

    return `以下の${sourceName}のビジネス文書を${targetName}に翻訳してください。

原文：
${text}

ビジネス翻訳の要件：
- フォーマルで丁寧な表現を使用する
- ビジネス用語を適切に翻訳する
- 原文の構造と形式を保持する
- 専門性と信頼性を維持する

翻訳結果：`;

  },

  // 技術文書翻訳
  technical: (text: string, sourceLanguage: string, targetLanguage: string) => {
    const languageNames = {
      'ja': '日本語',
      'en': '英語',
      'zh': '中国語',
      'ko': '韓国語',
      'es': 'スペイン語',
      'fr': 'フランス語',
      'de': 'ドイツ語',
      'it': 'イタリア語',
      'pt': 'ポルトガル語',
      'ru': 'ロシア語'
    };

    const sourceName = languageNames[sourceLanguage as keyof typeof languageNames] || sourceLanguage;
    const targetName = languageNames[targetLanguage as keyof typeof languageNames] || targetLanguage;

    return `以下の${sourceName}の技術文書を${targetName}に翻訳してください。

原文：
${text}

技術翻訳の要件：
- 技術用語を正確に翻訳する
- 専門性を維持する
- 手順や説明を明確に伝える
- 原文の技術的な詳細を保持する

翻訳結果：`;

  }
};

export default TRANSLATION_PROMPTS;
