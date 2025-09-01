# Bananano AI プラグイン ドキュメント

## 📚 ドキュメント構成

### **基本情報**
- [README.md](../README.md) - プラグイン概要・主要機能
- [CHANGELOG.md](./CHANGELOG.md) - バージョン履歴・変更点
- [INSTALLATION.md](./INSTALLATION.md) - 詳細インストール手順
- [API.md](./API.md) - API仕様・使用方法

### **開発者向け**
- [DEVELOPMENT.md](./DEVELOPMENT.md) - 開発ガイド・カスタマイズ
- [ARCHITECTURE.md](./ARCHITECTURE.md) - アーキテクチャ・設計思想
- [TESTING.md](./TESTING.md) - テスト方法・品質保証

### **ユーザー向け**
- [USER_GUIDE.md](./USER_GUIDE.md) - ユーザーガイド・チュートリアル
- [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) - トラブルシューティング
- [FAQ.md](./FAQ.md) - よくある質問

## 🚀 クイックスタート

### **1. インストール**
```bash
# プラグインを配置
cp -r src/plugins/sugoude/.template src/plugins/sugoude/bananano

# ページガワを作成
mkdir -p src/features/ai-tools/bananano-ai
```

### **2. 設定**
```typescript
// app-routes.tsx にルートを追加
<Route path="/ai-tools/bananano" element={<ProtectedRoute><BanananoAI /></ProtectedRoute>} />
```

### **3. 使用開始**
```typescript
// ページガワでプラグインを動的インポート
const BanananoMain = lazy(() => 
  import('../../../plugins/sugoude/bananano/components/BanananoMain')
    .then(module => ({ default: module.BanananoMain }))
);
```

## 📋 ドキュメント更新方針

### **README.md**
- プラグイン概要・主要機能
- 基本的なインストール手順
- 主要な使用方法
- 技術的特徴

### **docs/ フォルダ**
- 詳細なドキュメント
- 開発者向け情報
- トラブルシューティング
- バージョン履歴

### **更新タイミング**
- 機能追加時: 該当ドキュメントを更新
- バージョンアップ時: CHANGELOG.mdを更新
- 重大な変更時: 全ドキュメントをレビュー

## 🔗 関連ドキュメント

- [プラグインシステム](../docs/sugoude-renew/プラグイン/プラグインシステム.md)
- [プラグイン実装計画](../docs/sugoude-renew/プラグイン/プラグイン実装計画.md)
- [プラグインバリエーション](../docs/sugoude-renew/プラグイン/バリエーション.md)
