/**
 * エンベディング生成プロンプト
 */

export const getEmbeddingPrompt = (
  text: string,
  taskType: string
): string => {
  return `以下のテキストの意味的表現を生成してください：

テキスト: ${text}
タスクタイプ: ${taskType || 'semantic_similarity'}

エンベディング生成の要件：
- テキストの意味を正確に捉える
- 文脈を考慮した表現
- 一貫性のあるベクトル表現
- 類似テキストは近いベクトルになるよう調整

768次元のベクトル表現を生成してください。`
}
