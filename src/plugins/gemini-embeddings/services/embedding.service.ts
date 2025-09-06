/**
 * エンベディングサービス
 * Supabase Edge Function経由でGemini APIを呼び出し
 * エッジファンクション呼び出しは専用クライアントを使用
 */

import { 
  EmbeddingRequest, 
  EmbeddingResponse,
  SimilaritySearchRequest,
  SimilaritySearchResponse,
  BatchEmbeddingRequest,
  BatchEmbeddingResponse,
  EmbeddingData,
  SimilarityResult
} from '../types/embedding';
import { GeminiEmbeddingsEdgeFunction } from './edge-function';

export class EmbeddingService {
  private edgeFunction: GeminiEmbeddingsEdgeFunction;

  constructor() {
    this.edgeFunction = new GeminiEmbeddingsEdgeFunction();
  }

  /**
   * エンベディング生成
   */
  async generateEmbedding(request: EmbeddingRequest): Promise<EmbeddingResponse> {
    try {
      const data = await this.edgeFunction.invoke({
        mode: 'generate',
        text: request.text,
        model: request.model || 'gemini-embedding-001',
        taskType: request.taskType || 'semantic_similarity'
      });

      return data;

    } catch (error) {
      console.error('Embedding generation error:', error);
      return {
        success: false,
        text: request.text,
        model: request.model || 'gemini-embedding-001',
        dimensions: 0,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * バッチエンベディング生成
   */
  async generateBatchEmbeddings(request: BatchEmbeddingRequest): Promise<BatchEmbeddingResponse> {
    try {
      const data = await this.edgeFunction.invoke({
        mode: 'batch-generate',
        texts: request.texts,
        model: request.model || 'gemini-embedding-001',
        taskType: request.taskType || 'semantic_similarity'
      });

      return data;

    } catch (error) {
      console.error('Batch embedding generation error:', error);
      return {
        success: false,
        embeddings: [],
        totalProcessed: 0,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * 類似度検索
   */
  async similaritySearch(request: SimilaritySearchRequest): Promise<SimilaritySearchResponse> {
    try {
      // クエリのベクトルが提供されていない場合はエラー
      if (!request.queryEmbedding) {
        throw new Error('Query embedding is required for similarity search');
      }

      // クライアント側で類似度計算
      const similarities = request.embeddings.map(embedding => ({
        id: embedding.id,
        text: embedding.text,
        similarity: this.calculateCosineSimilarity(request.queryEmbedding!, embedding.embedding),
        metadata: embedding.metadata
      }));

      // 閾値でフィルタリング
      const filteredResults = similarities.filter(result => 
        result.similarity >= (request.threshold || 0.7)
      );

      // 類似度順でソート
      filteredResults.sort((a, b) => b.similarity - a.similarity);

      // topKで制限
      const topResults = filteredResults.slice(0, request.topK || 5);

      return {
        success: true,
        results: topResults,
        query: request.query,
        totalResults: topResults.length
      };

    } catch (error) {
      console.error('Similarity search error:', error);
      return {
        success: false,
        results: [],
        query: request.query,
        totalResults: 0,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * コサイン類似度計算
   */
  calculateCosineSimilarity(vecA: number[], vecB: number[]): number {
    if (vecA.length !== vecB.length) {
      throw new Error('Vector dimensions must match');
    }

    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < vecA.length; i++) {
      dotProduct += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }

    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  /**
   * エンベディング正規化
   */
  normalizeEmbedding(embedding: number[]): number[] {
    const magnitude = Math.sqrt(embedding.reduce((sum, val) => sum + val * val, 0));
    return embedding.map(val => val / magnitude);
  }

  /**
   * ストリーミング対応のバッチ処理
   */
  async processBatchStream(
    request: BatchEmbeddingRequest,
    onProgress?: (processed: number, total: number) => void
  ): Promise<BatchEmbeddingResponse> {
    try {
      const data = await this.edgeFunction.invoke({
        mode: 'batch-stream',
        texts: request.texts,
        model: request.model || 'gemini-embedding-001',
        taskType: request.taskType || 'semantic_similarity',
        batchSize: 10,
        onProgress
      });

      return data;

    } catch (error) {
      console.error('Batch stream processing error:', error);
      return {
        success: false,
        embeddings: [],
        totalProcessed: 0,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }
}

export default EmbeddingService;
