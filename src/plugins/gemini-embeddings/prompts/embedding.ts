/**
 * エンベディング生成プロンプトテンプレート
 */

export const EMBEDDING_PROMPTS = {
  // 基本エンベディング
  basic: (text: string, taskType: string = 'semantic_similarity') => {
    return `以下のテキストの意味的表現を生成してください：

テキスト: ${text}

タスクタイプ: ${taskType}

エンベディング生成の要件：
- テキストの意味を正確に捉える
- 文脈を考慮した表現
- 一貫性のあるベクトル表現
- 類似テキストは近いベクトルになるよう調整

ベクトル表現を生成してください。`;

  },

  // 検索用エンベディング
  retrieval: (text: string, isQuery: boolean = false) => {
    const type = isQuery ? 'クエリ' : 'ドキュメント';
    
    return `以下の${type}テキストの検索用エンベディングを生成してください：

テキスト: ${text}

検索用エンベディングの要件：
- 検索に最適化された表現
- キーワードと意味の両方を考慮
- 関連性の高いテキストを適切にマッチング
- 検索精度を最大化する表現

検索用ベクトル表現を生成してください。`;

  },

  // 分類用エンベディング
  classification: (text: string, categories?: string[]) => {
    const categoryInfo = categories ? `\nカテゴリ: ${categories.join(', ')}` : '';
    
    return `以下のテキストの分類用エンベディングを生成してください：

テキスト: ${text}${categoryInfo}

分類用エンベディングの要件：
- カテゴリ分類に最適化された表現
- 特徴的な要素を強調
- 分類境界を明確にする表現
- 類似カテゴリとの区別を明確化

分類用ベクトル表現を生成してください。`;

  },

  // クラスタリング用エンベディング
  clustering: (text: string) => {
    return `以下のテキストのクラスタリング用エンベディングを生成してください：

テキスト: ${text}

クラスタリング用エンベディングの要件：
- グループ化に適した表現
- 類似テキストを近くに配置
- 異なるテキストを遠くに配置
- クラスタの境界を明確にする表現

クラスタリング用ベクトル表現を生成してください。`;

  },

  // 多言語エンベディング
  multilingual: (text: string, language: string = 'ja') => {
    const languageInstruction = language === 'ja' 
      ? '日本語のテキストとして処理してください。'
      : `Process this text as ${language} language.`;
    
    return `${languageInstruction}

以下のテキストの多言語対応エンベディングを生成してください：

テキスト: ${text}
言語: ${language}

多言語エンベディングの要件：
- 言語固有の特徴を保持
- 異なる言語間での意味的類似性を考慮
- 文化的文脈を反映
- 言語横断的な検索に適した表現

多言語対応ベクトル表現を生成してください。`;

  }
};

export default EMBEDDING_PROMPTS;
