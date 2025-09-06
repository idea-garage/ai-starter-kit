/**
 * テキスト生成プロンプト
 */

export const getTextGenerationPrompt = (prompt: string, language?: string): string => {
  const languageInstruction = language ? `\n\n注意: 回答は${getLanguageName(language)}で出力してください。` : ''
  return prompt + languageInstruction
}

const getLanguageName = (language: string): string => {
  switch (language) {
    case 'ja': return '日本語'
    case 'en': return '英語'
    case 'zh': return '中国語'
    case 'ko': return '韓国語'
    default: return language
  }
}
