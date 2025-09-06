/**
 * Text-to-Speech プロンプト
 */

export const getTextToSpeechPrompt = (
  text: string,
  voice: string,
  language: string,
  speed: number
): string => {
  return `以下のテキストを音声に変換してください：

テキスト: ${text}
音声設定:
- 音声: ${voice || 'default'}
- 言語: ${language || 'ja'}
- 速度: ${speed || 1.0}x

音声生成の要件：
- 自然で流暢な発音
- 適切なイントネーション
- 聞き取りやすい速度
- 感情豊かな表現

音声データを生成してください。`
}
