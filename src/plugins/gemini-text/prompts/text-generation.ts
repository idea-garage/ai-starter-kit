/**
 * テキスト生成プロンプトテンプレート
 */

export const TEXT_GENERATION_PROMPTS = {
  // 基本テキスト生成
  basic: (prompt: string, language: string = 'ja') => {
    const languageInstruction = language === 'ja' 
      ? '日本語で回答してください。'
      : `Please respond in ${language}.`;
    
    return `${languageInstruction}

以下のプロンプトに基づいて、高品質なテキストを生成してください：

${prompt}

生成されたテキストは、明確で読みやすく、内容が充実しているものにしてください。`;

  },

  // ブログ記事生成
  blog: (topic: string, language: string = 'ja') => {
    const languageInstruction = language === 'ja' 
      ? '日本語で回答してください。'
      : `Please respond in ${language}.`;
    
    return `${languageInstruction}

以下のトピックについて、魅力的なブログ記事を生成してください：

トピック: ${topic}

記事の構成：
1. 導入部（読者の興味を引く）
2. 本文（詳細な説明と具体例）
3. 結論（まとめと行動喚起）

記事は読みやすく、実用的で、SEOを意識した内容にしてください。`;

  },

  // 商品説明文生成
  product: (productName: string, features: string[], language: string = 'ja') => {
    const languageInstruction = language === 'ja' 
      ? '日本語で回答してください。'
      : `Please respond in ${language}.`;
    
    return `${languageInstruction}

以下の商品について、魅力的な説明文を生成してください：

商品名: ${productName}
特徴: ${features.join(', ')}

説明文の要件：
- 商品の価値を明確に伝える
- 顧客のメリットを強調する
- 行動を促す表現を含める
- 信頼性を高める要素を含める

簡潔で説得力のある説明文にしてください。`;

  }
};

export default TEXT_GENERATION_PROMPTS;
