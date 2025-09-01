# Bananano AI プラグイン インストールガイド

## 📋 前提条件

### **必須環境**
- Node.js 18.x以上
- npm または yarn
- React 18.x以上
- TypeScript 5.x以上
- Supabase プロジェクト

### **必須プラグイン**
- `base` プラグインがインストールされていること
- Supabase環境変数が設定されていること

## 🚀 インストール手順

### **Step 1: プラグインの配置**

```bash
# プラグインを配置
cp -r src/plugins/sugoude/.template src/plugins/sugoude/bananano


### **Step 2: 依存関係の確認**

```bash
# package.jsonに必要な依存関係があることを確認
npm install
# または
yarn install
```

### **Step 3: ページガワの作成**

```bash
# ページ用ディレクトリを作成
mkdir -p src/features/ai-tools/bananano-ai
```

### **Step 4: ページガワコンポーネントの作成**

```typescript
// src/features/ai-tools/bananano-ai/index.tsx
import React, { lazy, Suspense } from 'react';
import { LoadingSpinner } from '../../../plugins/sugoude/base/components/LoadingSpinner';

const BanananoMain = lazy(() =>
  import('../../../plugins/sugoude/bananano/components/BanananoMain')
    .then(module => ({ default: module.BanananoMain }))
);

export const BanananoAI: React.FC = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <BanananoMain />
    </Suspense>
  );
};
```

### **Step 5: ルーティング設定**

```typescript
// src/app-routes.tsx
import { BanananoAI } from './features/ai-tools/bananano-ai';

// ルートを追加
<Route 
  path="/ai-tools/bananano" 
  element={<ProtectedRoute><BanananoAI /></ProtectedRoute>} 
/>
```

### **Step 6: Supabase設定**

```typescript
// .env.local
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### **Step 7: データベースマイグレーション**

```sql
-- 必要なテーブルを作成
CREATE TABLE IF NOT EXISTS bananano_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  tool_type TEXT NOT NULL,
  prompt TEXT,
  settings JSONB,
  result_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLSポリシーを設定
ALTER TABLE bananano_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own history" ON bananano_history
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own history" ON bananano_history
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

## 🔧 設定・カスタマイズ

### **環境変数の設定**

```bash
# .env.local
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_AI_API_KEY=your_ai_api_key  # オプション
```

### **プラグイン設定のカスタマイズ**

```typescript
// src/plugins/sugoude/bananano/config/custom-config.ts
export const CUSTOM_CONFIG = {
  maxImageSize: 1024,
  allowedFormats: ['jpg', 'png', 'webp'],
  defaultQuality: 'high',
  // その他のカスタム設定
};
```

### **スタイルのカスタマイズ**

```typescript
// src/plugins/sugoude/bananano/styles/custom-styles.ts
export const CUSTOM_STYLES = {
  primaryColor: '#3B82F6',
  secondaryColor: '#10B981',
  // その他のカスタムスタイル
};
```

## 🧪 動作確認

### **1. 開発サーバーの起動**

```bash
npm run dev
# または
yarn dev
```

### **2. ブラウザでの確認**

1. `http://localhost:8080/ai-tools/bananano` にアクセス
2. ログイン画面が表示されることを確認
3. ログイン後、Bananano AIのメイン画面が表示されることを確認

### **3. 機能テスト**

1. **ツール選択**: 各種ツールが選択できることを確認
2. **画像アップロード**: 画像のアップロードが正常に動作することを確認
3. **設定変更**: 各種設定が変更できることを確認
4. **履歴管理**: 履歴が保存・表示されることを確認

## 🚨 トラブルシューティング

### **よくある問題**

#### **1. プラグインが読み込まれない**
```bash
# 依存関係を確認
npm ls react typescript
# パスが正しいことを確認
ls src/plugins/sugoude/bananano/
```

#### **2. Supabase接続エラー**
```bash
# 環境変数を確認
echo $VITE_SUPABASE_URL
echo $VITE_SUPABASE_ANON_KEY
```

#### **3. 型エラー**
```bash
# TypeScriptの型チェック
npx tsc --noEmit
```

#### **4. スタイルが適用されない**
```bash
# Tailwind CSSの設定を確認
npx tailwindcss --help
```

### **ログの確認**

```bash
# ブラウザの開発者ツールでコンソールを確認
# エラーメッセージを確認
```

## 📞 サポート

### **問題が解決しない場合**

1. **GitHub Issues**: バグ報告・機能要望
2. **ドキュメント**: [docs/](./) ディレクトリを参照
3. **コミュニティ**: 開発者フォーラムで質問

### **開発者向けサポート**

- **アーキテクチャ**: [ARCHITECTURE.md](./ARCHITECTURE.md)
- **開発ガイド**: [DEVELOPMENT.md](./DEVELOPMENT.md)
- **テスト方法**: [TESTING.md](./TESTING.md)
