# デザインシステム

統一されたデザインシステムで、シンプルで汎用性の高いコンポーネントを提供します。

## 🚀 クイックスタート

### テーマ変更（2つの方法）

#### 方法1: 直接テーマを選択（推奨）
```typescript
// tokens/colors.ts
const selectedTheme = modernTheme; // ← ここを変更！
```

#### 方法2: 設定ファイルで変更
```typescript
// config/theme.ts
export const THEME_CONFIG = {
  current: 'modern', // ← キーを変更！
  // ...
};
```

## 🎨 利用可能なテーマ

| テーマ | 色合い | 用途 |
|--------|--------|------|
| `mystical` | 紫系 | AI/テクノロジー |
| `modern` | 青系 | モダンなデザイン |
| `natural` | 緑系 | ナチュラル |
| `warm` | オレンジ系 | ウォーム |
| `minimal` | グレー系 | ミニマル |

## 📁 ファイル構成

```
src/design-system/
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
│   └── colors.ts             # カラーパレット（テーマ+共通カラー）
├── components/
│   ├── Button/               # ボタンコンポーネント
│   ├── Card/                 # カードコンポーネント
│   └── Input/                # インプットコンポーネント
├── styles/
│   └── globals.css           # グローバルスタイル
└── hooks/
    └── useTheme.ts           # テーマフック
```

## 🔧 カスタマイズ

### 新しいテーマを追加

1. `tokens/themes/` に新しいテーマファイルを作成
2. `tokens/themes/index.ts` にテーマを追加
3. `tokens/colors.ts` でテーマを選択
4. `styles/globals.css` にCSS変数を追加

```typescript
// tokens/themes/custom.ts
export const customTheme = {
  primary: { /* カラーパレット */ },
  accent: { /* カラーパレット */ },
} as const;
```

```typescript
// tokens/themes/index.ts
export { customTheme } from './custom';
```

```typescript
// tokens/colors.ts
import { customTheme } from './themes';
const selectedTheme = customTheme; // ← 新しいテーマを選択
```

```css
/* styles/globals.css */
[data-theme="custom"] {
  --color-primary: hsl(300, 100%, 50%);
  --color-accent: hsl(320, 100%, 50%);
  --color-ring: hsl(300, 100%, 50%);
  --shadow-glow: 0 0 30px hsl(300 100% 75% / 0.4);
}
```

## 🎯 コンポーネント使用例

```tsx
import { Button, Card, Input } from '@/design-system';

// Button
<Button variant="hero" size="lg">ヒーローボタン</Button>
<Button variant="glass" loading>ローディング中</Button>

// Card
<Card variant="glass" interactive>
  <CardHeader>
    <CardTitle>ガラスカード</CardTitle>
  </CardHeader>
</Card>

// Input
<Input variant="glass" label="メールアドレス" leftIcon={<Mail />} />
```

## 📝 開発ガイド

### カラーパレットの命名規則

- **50-100**: 最も薄い色（背景用）
- **200-300**: 薄い色（ホバー用）
- **400-500**: ベース色（メイン）
- **600-700**: 濃い色（アクティブ用）
- **800-900**: 最も濃い色（テキスト用）

### HSL色空間

- **H (Hue)**: 色相（0-360度）
- **S (Saturation)**: 彩度（0-100%）
- **L (Lightness)**: 明度（0-100%）

例：`hsl(270, 100%, 50%)` = 紫、100%彩度、50%明度
