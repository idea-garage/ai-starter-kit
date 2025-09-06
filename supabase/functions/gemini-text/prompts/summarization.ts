/**
 * 要約プロンプト
 */

export const getSummarizationPrompt = (
  text: string,
  style: string,
  language?: string,
  maxLength?: number
): string => {
  const styleInstruction = getStyleInstruction(style)
  const languageInstruction = language ? `- 要約は${getLanguageName(language)}で出力する` : ''
  const lengthInstruction = maxLength ? `- 要約は${maxLength}文字以内で作成する` : ''

  return `以下のテキストを要約してください：

${text}

要約の要件：
- 重要なポイントを簡潔にまとめる
- 原文の意味を正確に保持する
- ${styleInstruction}
${languageInstruction}
${lengthInstruction}

要約結果：`
}

const getStyleInstruction = (style: string): string => {
  switch (style) {
    case 'bullet-points': return '箇条書きで整理する'
    case 'detailed': return '詳細に整理する'
    case 'brief': return '簡潔にまとめる'
    default: return '読みやすく整理された形にする'
  }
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
