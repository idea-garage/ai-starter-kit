# AI機能プラグイン実装計画

## Phase 1: 基本AI機能実装

### 1. gemini-text プラグイン

#### 1.1 ディレクトリ構造
```
src/plugins/gemini-text/
├── components/
│   ├── TextGenerator.tsx
│   ├── Translator.tsx
│   ├── Summarizer.tsx
│   └── LanguageSelector.tsx
├── services/
│   └── text-generation.service.ts
├── types/
│   └── text-generation.ts
├── prompts/
│   ├── text-generation.ts
│   ├── translation.ts
│   └── summarization.ts
├── index.ts
├── manifest.json
└── README.md
```

#### 1.2 実装タスク
- [ ] 基本ディレクトリ構造作成
- [ ] index.ts (プラグイン定義)
- [ ] manifest.json (プラグイン設定)
- [ ] types/text-generation.ts (型定義 - Supabase型使用)
- [ ] prompts/text-generation.ts (テキスト生成プロンプト)
- [ ] prompts/translation.ts (翻訳プロンプト)
- [ ] prompts/summarization.ts (要約プロンプト)
- [ ] services/text-generation.service.ts (テキスト生成サービス)
- [ ] components/TextGenerator.tsx (テキスト生成)
- [ ] components/Translator.tsx (翻訳)
- [ ] components/Summarizer.tsx (要約)
- [ ] components/LanguageSelector.tsx (言語選択)
- [ ] README.md (ドキュメント)

### 2. gemini-speech プラグイン

#### 2.1 ディレクトリ構造
```
src/plugins/gemini-speech/
├── components/
│   ├── TextToSpeech.tsx
│   ├── SpeechToText.tsx
│   └── VoiceSelector.tsx
├── services/
│   └── speech-generation.service.ts
├── types/
│   └── speech-generation.ts
├── prompts/
│   ├── text-to-speech.ts
│   └── speech-to-text.ts
├── index.ts
├── manifest.json
└── README.md
```

#### 2.2 実装タスク
- [ ] 基本ディレクトリ構造作成
- [ ] index.ts (プラグイン定義)
- [ ] manifest.json (プラグイン設定)
- [ ] types/speech-generation.ts (型定義 - Supabase型使用)
- [ ] prompts/text-to-speech.ts (TTSプロンプト)
- [ ] prompts/speech-to-text.ts (STTプロンプト)
- [ ] services/speech-generation.service.ts (音声生成サービス)
- [ ] components/TextToSpeech.tsx (TTS)
- [ ] components/SpeechToText.tsx (STT)
- [ ] components/VoiceSelector.tsx (音声選択)
- [ ] README.md (ドキュメント)

### 3. gemini-embeddings プラグイン

#### 3.1 ディレクトリ構造
```
src/plugins/gemini-embeddings/
├── components/
│   └── EmbeddingGenerator.tsx
├── services/
│   └── embedding.service.ts
├── types/
│   └── embedding.ts
├── prompts/
│   └── embedding.ts
├── index.ts
├── manifest.json
└── README.md
```

#### 3.2 実装タスク
- [ ] 基本ディレクトリ構造作成
- [ ] index.ts (プラグイン定義)
- [ ] manifest.json (プラグイン設定)
- [ ] types/embedding.ts (型定義 - Supabase型使用)
- [ ] prompts/embedding.ts (エンベディングプロンプト)
- [ ] services/embedding.service.ts (エンベディングサービス)
- [ ] components/EmbeddingGenerator.tsx (エンベディング生成)
- [ ] README.md (ドキュメント)

## Phase 2: エッジファンクション実装

### 5. gemini-text エッジファンクション

#### 5.1 ディレクトリ構造
```
supabase/functions/gemini-text/
├── index.ts
├── deno.json
└── README.md
```

#### 5.2 実装タスク
- [ ] index.ts (メイン関数)
- [ ] deno.json (Deno設定)
- [ ] README.md (ドキュメント)

### 6. gemini-speech エッジファンクション

#### 6.1 ディレクトリ構造
```
supabase/functions/gemini-speech/
├── index.ts
├── deno.json
└── README.md
```

#### 6.2 実装タスク
- [ ] index.ts (メイン関数)
- [ ] deno.json (Deno設定)
- [ ] README.md (ドキュメント)

### 7. gemini-embeddings エッジファンクション

#### 7.1 ディレクトリ構造
```
supabase/functions/gemini-embeddings/
├── index.ts
├── deno.json
└── README.md
```

#### 7.2 実装タスク
- [ ] index.ts (メイン関数)
- [ ] deno.json (Deno設定)
- [ ] README.md (ドキュメント)

## 実装優先順位

### 第1優先 (Week 1-2)
1. gemini-text プラグイン基本構造
2. gemini-text エッジファンクション
3. プロンプトファイル分離設計

### 第2優先 (Week 3-4)
1. gemini-speech プラグイン基本構造
2. gemini-speech エッジファンクション
3. TTS・STT機能実装

### 第3優先 (Week 5-6)
1. gemini-embeddings プラグイン基本構造
2. gemini-embeddings エッジファンクション
3. ベクトル検索・類似度計算

## 技術仕様

### 共通仕様
- **フレームワーク**: React + TypeScript
- **スタイリング**: Tailwind CSS
- **状態管理**: React Hooks
- **API**: Supabase Edge Functions
- **ストレージ**: Supabase Storage
- **認証**: Supabase Auth

### プロンプト設計原則
- **分離**: 機能別にプロンプトファイルを分離
- **テンプレート**: 変数置換可能なテンプレート形式
- **多言語**: 日本語・英語対応
- **カスタマイズ**: ユーザー設定可能

### データベース設計
- **テーブル**: 各プラグイン固有のテーブル
- **ストレージ**: 生成ファイルの保存
- **メタデータ**: 生成履歴・設定の管理
- **インデックス**: 検索・フィルタリング用

---

**更新日**: 2025-01-XX
**現在の段階**: Phase 1 準備中
**次のマイルストーン**: gemini-text プラグイン開発開始
