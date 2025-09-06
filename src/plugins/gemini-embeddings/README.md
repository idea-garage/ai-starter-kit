# Gemini Embeddings Plugin

Gemini APIを使用したテキストエンベディング・類似度検索機能を提供するプラグインです。

## 機能

- **エンベディング生成**: テキストをベクトル表現に変換
- **類似度検索**: ベクトル間の類似度を計算・検索
- **バッチ処理**: 複数テキストの一括処理
- **多様なタスクタイプ**: 検索、分類、クラスタリング対応

## コンポーネント

### EmbeddingGenerator
エンベディング生成・検索コンポーネント
- テキスト入力
- タスクタイプ選択
- エンベディング生成
- 類似度検索
- 保存済みエンベディング管理

## 使用方法

```tsx
import { EmbeddingGenerator } from '@/plugins/gemini-embeddings';

// エンベディング生成・検索
<EmbeddingGenerator 
  onGenerate={(result) => console.log(result)}
  onSearch={(result) => console.log(result)}
/>
```

## 設定

### 環境変数
- `SUPABASE_URL`: SupabaseプロジェクトURL
- `GEMINI_API_KEY`: Gemini APIキー（エッジファンクション内で設定）

### エッジファンクション
`supabase/functions/gemini-embeddings/` でAPI呼び出しを処理

## 型定義

```typescript
interface EmbeddingRequest {
  text: string;
  model?: string;
  taskType?: 'retrieval_document' | 'retrieval_query' | 'semantic_similarity' | 'classification' | 'clustering';
}

interface EmbeddingResponse {
  success: boolean;
  embedding?: number[];
  text: string;
  model: string;
  dimensions: number;
  error?: string;
}
```

## タスクタイプ

- **semantic_similarity**: 意味的類似性検索
- **retrieval_document**: ドキュメント検索用
- **retrieval_query**: クエリ検索用
- **classification**: 分類タスク用
- **clustering**: クラスタリング用

## プロンプト管理

プロンプトテンプレートは `prompts/embedding.ts` で管理：
- 基本エンベディング
- 検索用エンベディング
- 分類用エンベディング
- クラスタリング用エンベディング
- 多言語エンベディング

## ライセンス

このプラグインは商用ライセンスです。詳細は `LICENSE` ファイルを参照してください。
