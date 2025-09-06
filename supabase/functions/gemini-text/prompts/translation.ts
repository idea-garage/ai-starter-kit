/**
 * 翻訳プロンプト
 */

export const getTranslationPrompt = (
  text: string, 
  sourceLanguage: string, 
  targetLanguage: string
): string => {
  return `以下の${sourceLanguage}のテキストを${targetLanguage}に翻訳してください：

${text}

翻訳結果のみを出力してください。前置きや説明は不要です。`
}
