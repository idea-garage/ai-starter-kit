/**
 * Gemini Embeddings Plugin
 * テキストのベクトル化・類似度検索機能を提供
 */

export { EmbeddingGenerator } from './components/EmbeddingGenerator';
export { EmbeddingService } from './services/embedding.service';

export * from './types/embedding';

// プラグイン情報
export const pluginInfo = {
  name: 'gemini-embeddings',
  version: '1.0.0',
  description: 'Gemini APIを使用したテキストエンベディング・類似度検索機能',
  author: 'Flapbase Platform',
  license: 'Commercial',
  dependencies: ['@supabase/supabase-js'],
  features: [
    'Text Embedding Generation',
    'Similarity Search',
    'Vector Operations',
    'Multi-language Support'
  ]
};
