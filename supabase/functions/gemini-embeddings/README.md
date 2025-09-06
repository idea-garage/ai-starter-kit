# Gemini Embeddings Edge Function

Gemini APIを使用したテキストエンベディング・類似度検索機能を提供するSupabase Edge Functionです。

## 機能

- **エンベディング生成**: テキストをベクトル表現に変換
- **バッチエンベディング**: 複数テキストの一括処理
- **類似度検索**: ベクトル間の類似度を計算・検索

## 使用方法

### エンベディング生成
```bash
curl -X POST 'https://your-project.supabase.co/functions/v1/gemini-embeddings' \
  -H 'Authorization: Bearer YOUR_ANON_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "mode": "generate",
    "text": "こんにちは、世界！",
    "model": "text-embedding-004",
    "taskType": "semantic_similarity"
  }'
```

### バッチエンベディング生成
```bash
curl -X POST 'https://your-project.supabase.co/functions/v1/gemini-embeddings' \
  -H 'Authorization: Bearer YOUR_ANON_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "mode": "batch-generate",
    "texts": ["テキスト1", "テキスト2", "テキスト3"],
    "model": "text-embedding-004",
    "taskType": "semantic_similarity"
  }'
```

### 類似度検索
```bash
curl -X POST 'https://your-project.supabase.co/functions/v1/gemini-embeddings' \
  -H 'Authorization: Bearer YOUR_ANON_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "mode": "similarity-search",
    "query": "検索クエリ",
    "embeddings": [
      {
        "id": "1",
        "text": "テキスト1",
        "embedding": [0.1, 0.2, ...],
        "metadata": {}
      }
    ],
    "topK": 5,
    "threshold": 0.7
  }'
```

## 環境変数

- `GEMINI_API_KEY`: Gemini APIキー（必須）

## レスポンス形式

### エンベディング生成レスポンス
```typescript
{
  success: boolean;
  embedding?: number[];
  text: string;
  model: string;
  dimensions: number;
  error?: string;
}
```

### 類似度検索レスポンス
```typescript
{
  success: boolean;
  results: Array<{
    id: string;
    text: string;
    similarity: number;
    metadata?: Record<string, any>;
  }>;
  query: string;
  totalResults: number;
  error?: string;
}
```

## タスクタイプ

- `semantic_similarity`: 意味的類似性検索
- `retrieval_document`: ドキュメント検索用
- `retrieval_query`: クエリ検索用
- `classification`: 分類タスク用
- `clustering`: クラスタリング用

## デプロイ

```bash
supabase functions deploy gemini-embeddings
```
