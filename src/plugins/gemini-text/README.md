# Gemini Text Plugin

Gemini APIを使用したテキスト生成、翻訳、要約機能を提供するプラグインです。

## 機能

- **テキスト生成**: プロンプトに基づく高品質なテキスト生成
- **翻訳**: 多言語間の翻訳機能
- **要約**: 様々なスタイルでのテキスト要約
- **言語選択**: 12言語対応の言語選択機能

## コンポーネント

### TextGenerator
基本的なテキスト生成コンポーネント
- プロンプト入力
- 言語選択
- パラメータ調整（トークン数、創造性）

### Translator
翻訳機能コンポーネント
- 翻訳元・翻訳先言語選択
- 言語入れ替え機能
- リアルタイム翻訳

### Summarizer
要約機能コンポーネント
- 4つの要約スタイル（基本・詳細・箇条書き・短縮）
- 文字数制限設定
- 言語選択

### LanguageSelector
汎用言語選択コンポーネント
- 12言語対応
- フラグアイコン表示
- 再利用可能

## 使用方法

```tsx
import { TextGenerator, Translator, Summarizer } from '@/plugins/gemini-text';

// テキスト生成
<TextGenerator onGenerate={(result) => console.log(result)} />

// 翻訳
<Translator onTranslate={(result) => console.log(result)} />

// 要約
<Summarizer onSummarize={(result) => console.log(result)} />
```

## 設定

### 環境変数
- `SUPABASE_URL`: SupabaseプロジェクトURL
- `GEMINI_API_KEY`: Gemini APIキー（エッジファンクション内で設定）

### エッジファンクション
`supabase/functions/gemini-text/` でAPI呼び出しを処理

## 型定義

```typescript
interface TextGenerationRequest {
  prompt: string;
  mode: 'text-generation' | 'translation' | 'summarization';
  language?: string;
  targetLanguage?: string;
  maxTokens?: number;
  temperature?: number;
}

interface TextGenerationResponse {
  success: boolean;
  text: string;
  mode: string;
  language?: string;
  targetLanguage?: string;
  error?: string;
}
```

## プロンプト管理

プロンプトテンプレートは `prompts/` ディレクトリで管理：
- `text-generation.ts`: テキスト生成プロンプト
- `translation.ts`: 翻訳プロンプト
- `summarization.ts`: 要約プロンプト

## ライセンス

このプラグインは商用ライセンスです。詳細は `LICENSE` ファイルを参照してください。
