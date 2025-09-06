# Gemini Speech Plugin

Gemini APIを使用した音声合成（TTS）・音声認識（STT）機能を提供するプラグインです。

## 機能

- **Text-to-Speech (TTS)**: テキストを自然な音声に変換
- **Speech-to-Text (STT)**: 音声をテキストに変換
- **音声選択**: 複数の音声タイプから選択
- **多言語対応**: 日本語、英語、中国語、韓国語

## コンポーネント

### TextToSpeech
音声合成コンポーネント
- テキスト入力
- 音声・言語選択
- 速度調整
- 音声プレビュー

### SpeechToText
音声認識コンポーネント
- 録音機能
- 言語選択
- 文字起こし結果表示

### VoiceSelector
音声選択コンポーネント
- 言語別音声選択
- 性別・年齢別音声
- 再利用可能

## 使用方法

```tsx
import { TextToSpeech, SpeechToText, VoiceSelector } from '@/plugins/gemini-speech';

// 音声合成
<TextToSpeech onGenerate={(result) => console.log(result)} />

// 音声認識
<SpeechToText onTranscribe={(result) => console.log(result)} />

// 音声選択
<VoiceSelector value={voice} onChange={setVoice} language="ja" />
```

## 設定

### 環境変数
- `SUPABASE_URL`: SupabaseプロジェクトURL
- `GEMINI_API_KEY`: Gemini APIキー（エッジファンクション内で設定）

### エッジファンクション
`supabase/functions/gemini-speech/` でAPI呼び出しを処理

## 型定義

```typescript
interface TextToSpeechRequest {
  text: string;
  voice?: string;
  language?: string;
  speed?: number;
  pitch?: number;
  volume?: number;
}

interface SpeechToTextRequest {
  audioData: string; // Base64 encoded audio
  language?: string;
  format?: 'wav' | 'mp3' | 'ogg';
  sampleRate?: number;
}
```

## プロンプト管理

プロンプトテンプレートは `prompts/` ディレクトリで管理：
- `text-to-speech.ts`: TTSプロンプト
- `speech-to-text.ts`: STTプロンプト

## ライセンス

このプラグインは商用ライセンスです。詳細は `LICENSE` ファイルを参照してください。
