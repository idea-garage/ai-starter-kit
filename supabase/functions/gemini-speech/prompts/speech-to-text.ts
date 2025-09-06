/**
 * Speech-to-Text プロンプト
 */

export const getSpeechToTextPrompt = (
  audioData: string,
  language: string,
  format: string
): string => {
  return `以下の音声データをテキストに変換してください：

音声データ: ${audioData}
言語: ${language || 'ja'}
フォーマット: ${format || 'wav'}

音声認識の要件：
- 正確な文字起こし
- 句読点の適切な配置
- 話者の意図を正確に反映
- 音声の品質に関わらず最善の結果を提供

音声データをテキストに変換してください。`
}
