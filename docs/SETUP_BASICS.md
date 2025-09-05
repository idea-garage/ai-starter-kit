# セットアップ基礎知識

## 基本コマンド

'bash'とある部分は、ターミナル(Mac) やPowerShell(Windows) で実行

```bash
# プロジェクト操作
npm install  # 依存関係インストール
npm run dev  # 開発サーバー起動
```

## セットアップ手順

1. プロジェクトフォルダに移動
2. `npm install` で依存関係をインストール
3. `npm run dev` で開発サーバー起動

## 環境変数

`.env`ファイルにAPIキーを設定：
```
VITE_SUPABASE_URL=your-url
VITE_SUPABASE_PUBLISHABLE_KEY=your-key
GEMINI_API_KEY=your-key
```
