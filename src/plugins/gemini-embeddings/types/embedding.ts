/**
 * エンベディング関連の型定義
 */

// エンベディング生成リクエスト
export interface EmbeddingRequest {
  text: string;
  model?: string; // 'text-embedding-004' など
  taskType?: 'retrieval_document' | 'retrieval_query' | 'semantic_similarity' | 'classification' | 'clustering';
}

// エンベディング生成レスポンス
export interface EmbeddingResponse {
  success: boolean;
  embedding?: number[];
  text: string;
  model: string;
  dimensions: number;
  error?: string;
}

// 類似度検索リクエスト
export interface SimilaritySearchRequest {
  query: string;
  queryEmbedding?: number[]; // 検索クエリのベクトル（オプション）
  embeddings: EmbeddingData[];
  topK?: number; // デフォルト: 5
  threshold?: number; // 類似度閾値 (0-1)
}

// エンベディングデータ
export interface EmbeddingData {
  id: string;
  text: string;
  embedding: number[];
  metadata?: Record<string, any>;
}

// 類似度検索結果
export interface SimilarityResult {
  id: string;
  text: string;
  similarity: number;
  metadata?: Record<string, any>;
}

// 類似度検索レスポンス
export interface SimilaritySearchResponse {
  success: boolean;
  results: SimilarityResult[];
  query: string;
  totalResults: number;
  error?: string;
}

// バッチエンベディングリクエスト
export interface BatchEmbeddingRequest {
  texts: string[];
  model?: string;
  taskType?: string;
}

// バッチエンベディングレスポンス
export interface BatchEmbeddingResponse {
  success: boolean;
  embeddings: EmbeddingResponse[];
  totalProcessed: number;
  error?: string;
}

// エンベディングモデル設定
export interface EmbeddingModel {
  name: string;
  dimensions: number;
  maxTokens: number;
  description: string;
  supportedLanguages: string[];
}

// 類似度計算オプション
export interface SimilarityOptions {
  method: 'cosine' | 'euclidean' | 'dot_product';
  normalize?: boolean;
}
