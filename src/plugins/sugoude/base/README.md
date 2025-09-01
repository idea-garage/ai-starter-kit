# ⚠️ ベースプラグイン（必須・編集禁止）

**このプラグインは削除・編集しないでください！**

## 重要性

ベースプラグインは、スゴウデプラグインシステムの**基盤**です。

- **全プラグインが依存**: 他のプラグインは全てベースプラグインに依存
- **Supabaseクライアント提供**: 統一されたSupabase接続
- **共通ユーティリティ**: 日付処理などの基本機能
- **共通コンポーネント**: UIコンポーネントと共通コンポーネント
- **型定義**: プラグインシステムの基本型

## 削除・編集した場合の影響

ベースプラグインを削除・編集すると：

1. **全プラグインが動作停止**
2. **Supabase接続エラー**
3. **コンポーネントの読み込みエラー**
4. **型定義の欠如**
5. **システム全体の不整合**

## プラットフォーム管理

このプラグインは**プラットフォーム側で管理**されています：

- **編集禁止**: ユーザー環境での編集は禁止
- **自動更新**: プラットフォーム側で更新される
- **バージョン管理**: プラットフォーム側でバージョン管理
- **互換性保証**: プラットフォーム側で互換性を保証

## 構造

```
sugoude-base/
├── services/                 # サービス
│   ├── sugoude-supabase.service.ts  # Supabase関連
│   ├── sugoude-base.service.ts      # 共通ユーティリティ
│   └── index.ts             # エクスポート
├── components/              # コンポーネント
│   ├── ui/                  # UIコンポーネント
│   │   ├── Button.tsx      # ボタンコンポーネント
│   │   ├── Card.tsx        # カードコンポーネント
│   │   ├── Input.tsx       # 入力コンポーネント
│   │   └── index.ts        # UIコンポーネントエクスポート
│   ├── LoadingSpinner.tsx  # ローディングスピナー
│   ├── ErrorMessage.tsx    # エラーメッセージ
│   ├── EmptyState.tsx      # 空状態
│   └── index.ts            # コンポーネント全体エクスポート
├── types/                   # 型定義（削除済み）
├── config/                  # 設定（削除済み）
├── index.ts                 # エントリーポイント
├── manifest.json            # プラグイン情報
└── README.md               # このファイル
```

## 提供機能

### Supabase関連
- **supabase**: Supabaseクライアント
- **Tables**: テーブル型定義
- **TablesInsert**: 挿入用型定義
- **TablesUpdate**: 更新用型定義

### 共通ユーティリティ
- **dateUtils.now()**: 現在時刻をUTCでISO文字列取得
- **dateUtils.parseDate()**: 日付文字列をDateオブジェクトに変換

### UIコンポーネント（components/ui/）
- **Button**: バリアント、サイズ、ローディング状態対応
- **Card**: タイトル、サブタイトル、パディング、シャドウ対応
- **Input**: ラベル、エラー、バリデーション対応

### 共通コンポーネント（components/）
- **LoadingSpinner**: サイズ、色、アクセシビリティ対応
- **ErrorMessage**: エラー、警告、情報メッセージ対応
- **EmptyState**: 空状態表示、アイコン、アクション対応

## 使用方法

### 他のプラグインでの使用

```typescript
// Supabase関連
import { supabase } from '../../sugoude-base/services/sugoude-supabase.service';
import type { Tables, TablesInsert, TablesUpdate } from '../../sugoude-base/services/sugoude-supabase.service';

// 共通ユーティリティ
import { dateUtils } from '../../sugoude-base/services/sugoude-base.service';

// UIコンポーネント
import { Button, Card, Input } from '../../sugoude-base/components/ui';

// 共通コンポーネント
import { LoadingSpinner, ErrorMessage, EmptyState } from '../../sugoude-base/components';

// 使用例
const now = dateUtils.now();
const data = await supabase.from('your_table').select('*');
```

### 利用側での使用

```typescript
// ベースプラグインのインポート
import BasePlugin from '@/features/sugoude/plugins/sugoude-base';

// サービスの動的読み込み
const supabaseService = await BasePlugin.services.supabase();
const { supabase } = await supabaseService();

// UIコンポーネントの動的読み込み
const Button = await BasePlugin.components.ui.Button();
const { Button: ButtonComponent } = await Button();

// 共通コンポーネントの動的読み込み
const LoadingSpinner = await BasePlugin.components.LoadingSpinner();
const { LoadingSpinner: SpinnerComponent } = await LoadingSpinner();
```

## 注意事項

- **削除禁止**: このプラグインは絶対に削除しないでください
- **編集禁止**: このプラグインは絶対に編集しないでください
- **名前変更禁止**: フォルダ名やファイル名を変更しないでください
- **依存関係**: 他のプラグインが正常に動作するために必須です
- **プラットフォーム管理**: プラットフォーム側で管理されるため、ユーザー側での変更は禁止です

## トラブルシューティング

### ベースプラグインが見つからない場合

```bash
# プラグインの再インストール（プラットフォーム側で実行）
# ユーザー側では実行しないでください
```

### 依存関係エラーが発生した場合

1. ベースプラグインが存在することを確認
2. パスが正しいことを確認
3. インポート文を確認
4. プラットフォーム側に問い合わせ

## 更新について

ベースプラグインの更新は、プラットフォーム側で管理されます：

- **新機能追加**: プラットフォーム側で追加
- **バグ修正**: プラットフォーム側で修正
- **互換性**: プラットフォーム側で保証

ユーザー側での更新は不要です。プラットフォーム側で自動的に管理されます。

## プラットフォーム連携

このプラグインは以下のプラットフォーム機能と連携します：

- **プラグイン管理システム**: バージョン管理、依存関係管理
- **Supabase管理**: 接続設定、型定義管理
- **開発支援**: 開発ツール、デバッグ支援

ユーザー側での設定や管理は不要です。
