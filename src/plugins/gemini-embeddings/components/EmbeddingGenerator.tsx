import React, { useState } from 'react';
import { EmbeddingRequest, EmbeddingResponse, SimilaritySearchRequest, SimilaritySearchResponse, EmbeddingData } from '../types/embedding';
import { EmbeddingService } from '../services/embedding.service';

interface EmbeddingGeneratorProps {
  onGenerate?: (response: EmbeddingResponse) => void;
  onSearch?: (response: SimilaritySearchResponse) => void;
  className?: string;
}

export const EmbeddingGenerator: React.FC<EmbeddingGeneratorProps> = ({ 
  onGenerate, 
  onSearch,
  className = '' 
}) => {
  const [text, setText] = useState('');
  const [taskType, setTaskType] = useState('semantic_similarity');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<EmbeddingResponse | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<SimilaritySearchResponse | null>(null);
  const [storedEmbeddings, setStoredEmbeddings] = useState<EmbeddingData[]>([]);
  const embeddingService = new EmbeddingService();

  const taskTypes = [
    { value: 'semantic_similarity', label: '意味的類似性' },
    { value: 'retrieval_document', label: 'ドキュメント検索' },
    { value: 'retrieval_query', label: 'クエリ検索' },
    { value: 'classification', label: '分類' },
    { value: 'clustering', label: 'クラスタリング' }
  ];

  const handleGenerate = async () => {
    if (!text.trim()) return;

    setIsGenerating(true);
    setResult(null); // 前回の結果をクリア
    
    try {
      // 実際のサービス呼び出し
      const response = await embeddingService.generateEmbedding({
        text,
        taskType: taskType as 'semantic_similarity' | 'retrieval_document' | 'retrieval_query' | 'classification' | 'clustering',
        model: 'text-embedding-004'
      });

      setResult(response);
      
      // 成功時は自動でローカル保存
      if (response.success && response.embedding) {
        const newEmbedding: EmbeddingData = {
          id: Date.now().toString(),
          text: response.text,
          embedding: response.embedding,
          metadata: { taskType, timestamp: new Date().toISOString() }
        };
        setStoredEmbeddings(prev => [...prev, newEmbedding]);
      }
      
      onGenerate?.(response);
    } catch (error) {
      console.error('Embedding generation error:', error);
      const errorResponse: EmbeddingResponse = {
        success: false,
        text,
        model: 'text-embedding-004',
        dimensions: 0,
        error: 'エンベディング生成に失敗しました'
      };
      setResult(errorResponse);
    } finally {
      setIsGenerating(false);
    }
  };

  const removeEmbedding = (id: string) => {
    setStoredEmbeddings(prev => prev.filter(embedding => embedding.id !== id));
  };

  const handleSimilaritySearch = async () => {
    if (!searchQuery.trim() || storedEmbeddings.length === 0) return;

    setIsSearching(true);
    
    try {
      // 1. 検索クエリをベクトル化
      const queryEmbeddingResponse = await embeddingService.generateEmbedding({
        text: searchQuery,
        taskType: 'semantic_similarity' as const, // 検索用はsemantic_similarityで統一
        model: 'text-embedding-004'
      });

      if (!queryEmbeddingResponse.success || !queryEmbeddingResponse.embedding) {
        throw new Error('検索クエリのベクトル化に失敗しました');
      }

      // 2. ベクトル化されたクエリで類似度検索
      const response = await embeddingService.similaritySearch({
        query: searchQuery,
        queryEmbedding: queryEmbeddingResponse.embedding,
        embeddings: storedEmbeddings,
        topK: 3,
        threshold: 0.5
      } as SimilaritySearchRequest);

      setSearchResult(response);
      onSearch?.(response);
    } catch (error) {
      console.error('Similarity search error:', error);
      const errorResponse: SimilaritySearchResponse = {
        success: false,
        results: [],
        query: searchQuery,
        totalResults: 0,
        error: '類似度検索に失敗しました'
      };
      setSearchResult(errorResponse);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className={`p-6 bg-card rounded-lg shadow-md ${className}`}>
      <h2 className="text-xl font-bold mb-4 text-foreground">エンベディング生成・検索</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 左側: エンベディング生成と保存済み表示 */}
        <div className="space-y-6">
          {/* エンベディング生成 */}
          <div className="space-y-4">
          <h3 className="text-lg font-medium text-foreground">エンベディング生成</h3>
          
          <div>
            <label className="block text-sm font-medium mb-2 text-foreground">テキスト</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="エンベディングを生成したいテキストを入力してください..."
              className="w-full p-3 border border-input rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-foreground">タスクタイプ</label>
            <select
              value={taskType}
              onChange={(e) => setTaskType(e.target.value)}
              className="w-full p-2 border border-input rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground"
            >
              {taskTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating || !text.trim()}
            className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 disabled:bg-muted disabled:cursor-not-allowed"
          >
            {isGenerating ? '生成中...' : 'エンベディング生成'}
          </button>

          {result && (
          <div className="p-4 bg-muted rounded-md">
            <h4 className="font-medium mb-2 text-foreground">生成結果</h4>
              {result.success ? (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    モデル: {result.model} | 次元数: {result.dimensions}
                  </p>
                  <p className="text-xs text-green-600">✓ 自動でローカル保存されました</p>
                </div>
              ) : (
                <p className="text-red-600">エラー: {result.error}</p>
              )}
            </div>
          )}
          </div>

          {/* 保存済みエンベディング */}
          {storedEmbeddings.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-medium text-foreground">保存済みエンベディング ({storedEmbeddings.length})</h3>
                <span className="text-xs text-muted-foreground">(ブラウザローカル)</span>
              </div>
              <div className="max-h-60 overflow-y-auto space-y-1">
                {storedEmbeddings.map(embedding => (
                  <div key={embedding.id} className="flex items-center justify-between p-2 bg-muted rounded text-sm text-foreground">
                    <span className="flex-1 truncate">{embedding.text.substring(0, 50)}...</span>
                    <button
                      onClick={() => removeEmbedding(embedding.id)}
                      className="ml-2 px-1 py-1 text-muted-foreground hover:text-foreground"
                      title="削除"
                    >
                      ✗
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 右側: 類似度検索と結果表示 */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-foreground">類似度検索</h3>
          
          <div>
            <label className="block text-sm font-medium mb-2 text-foreground">検索クエリ</label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="検索したいテキストを入力してください..."
              className="w-full p-3 border border-input rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground"
            />
          </div>

          <button
            onClick={handleSimilaritySearch}
            disabled={isSearching || !searchQuery.trim() || storedEmbeddings.length === 0}
            className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 disabled:bg-muted disabled:cursor-not-allowed"
          >
            {isSearching ? '検索中...' : 
             storedEmbeddings.length === 0 ? 'エンベディングを保存してください' : 
             !searchQuery.trim() ? '検索クエリを入力してください' : 
             '類似度検索'}
          </button>

          {searchResult && (
          <div className="p-4 bg-muted rounded-md">
            <h4 className="font-medium mb-2 text-foreground">検索結果</h4>
              {searchResult.success ? (
                <div className="space-y-2">
                  {searchResult.results.map((result, index) => (
                    <div key={result.id} className="p-2 bg-card rounded border border-border">
                      <p className="text-sm font-medium text-foreground">類似度: {(result.similarity * 100).toFixed(1)}%</p>
                      <p className="text-sm text-foreground">{result.text}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-red-600">エラー: {searchResult.error}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmbeddingGenerator;
