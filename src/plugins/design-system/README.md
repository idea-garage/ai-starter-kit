# デザインシステムプラグイン

## 📋 概要

このプラグインは、統一されたデザインシステムを提供します。現在は開発中で、フロント画面からは切り離されています。

## 🚧 開発状況

- **ステータス**: 開発中（未完成）
- **統合状況**: フロント画面から切り離し済み
- **保管場所**: `src/plugins/design-system/`

## 📁 ファイル構成

```
src/plugins/design-system/
├── config/
│   └── theme.ts              # テーマ設定
├── tokens/
│   ├── themes/               # 1テーマ1ファイル
│   │   ├── mystical.ts       # 紫系テーマ
│   │   ├── modern.ts         # 青系テーマ
│   │   ├── natural.ts        # 緑系テーマ
│   │   ├── warm.ts           # オレンジ系テーマ
│   │   ├── minimal.ts        # グレー系テーマ
│   │   └── index.ts          # テーマ統合
│   ├── colors.ts             # カラーパレット
│   ├── spacing.ts            # スペーシング
│   ├── typography.ts         # タイポグラフィ
│   ├── animations.ts         # アニメーション
│   ├── button-styles.ts      # ボタンスタイル
│   ├── card-styles.ts        # カードスタイル
│   ├── input-styles.ts       # インプットスタイル
│   └── decoration-styles.ts  # 装飾スタイル
├── components/
│   ├── Button/               # ボタンコンポーネント
│   ├── Card/                 # カードコンポーネント
│   └── Input/                # インプットコンポーネント
├── styles/
│   ├── globals.css           # グローバルスタイル
│   └── themes/               # テーマ別CSS
│       ├── mystical.css
│       ├── modern.css
│       ├── natural.css
│       ├── warm.css
│       └── minimal.css
├── hooks/
│   └── useTheme.ts           # テーマフック
└── index.ts                  # 統合エクスポート
```

## 🎨 利用可能なテーマ

| テーマ | 色合い | 用途 |
|--------|--------|------|
| `mystical` | 紫系 | AI/テクノロジー |
| `modern` | 青系 | モダンなデザイン |
| `natural` | 緑系 | ナチュラル |
| `warm` | オレンジ系 | ウォーム |
| `minimal` | グレー系 | ミニマル |

## 🔧 今後の開発予定

1. **統一感の改善**: 全体的なデザインの一貫性を向上
2. **調整の簡素化**: テーマ変更の仕組みをより簡単に
3. **パフォーマンス最適化**: CSS変数の動的生成を改善
4. **ドキュメント整備**: 使用方法の詳細な説明

## 📝 注意事項

- このプラグインは現在開発中です
- フロント画面からは切り離されています
- 将来的に統合予定ですが、現在は独立して開発中

## 🚀 将来の統合方法

```typescript
// 将来的な統合例
import { useTheme, Button, Card } from '@/plugins/design-system';

// テーマの適用
useTheme();

// コンポーネントの使用
<Button variant="hero" size="lg">ヒーローボタン</Button>
<Card variant="glass" interactive>ガラスカード</Card>
```
