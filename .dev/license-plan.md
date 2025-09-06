# ライセンス戦略プラン

## 現在の状況（試験販売）
- **配布元**: sugoude.pro
- **段階**: 試験販売
- **構成**: 最小限（LICENSE 1つのみ）
- **チェッカー**: なし

## 最小構成の実装方法

### 1. 必要なファイル（最小限）
```
LICENSE                    # MIT License（ベース）
LICENSE-COMMERCIAL.md     # 商用プラグイン条項
package.json              # ライセンス情報
README.md                 # ライセンス説明
```

### 2. 不要なファイル（試験販売では除外）
```
src/plugins/base/license-checker.ts    # チェッカー機能
src/config/distribution.ts             # 配布設定
src/components/common/LicenseNotice.tsx # ライセンス表示
```

### 3. package.json の設定
```json
{
  "name": "bananano-template",
  "license": "MIT",
  "private": false,
  "author": "Flapbase Team",
  "homepage": "https://sugoude.pro",
  "repository": {
    "type": "git",
    "url": "https://github.com/flapbase/bananano-template.git"
  }
}
```

### 4. LICENSE ファイル
```text
MIT License

Copyright (c) 2025 Flapbase Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

PLUGIN LICENSING NOTICE

The plugins located in the src/plugins/ directory are commercial software
distributed by Flapbase Platform. These plugins are NOT covered by the MIT
license above and require separate commercial licensing.

For plugin licensing information, please contact:
- Email: support@flapbase.com
- Website: https://flapbase.com

Commercial use of plugins without proper licensing is prohibited.
```

### 5. LICENSE-COMMERCIAL.md の設定
```markdown
# Commercial License Agreement

## Flapbase Bananano Template - Commercial Plugins

### Commercial Plugins
- **gemini-images-pro**: AI image generation
- **stripe-payment-pro**: Payment processing
- **resend-email-pro**: Email delivery
- **admin-user-management-pro**: User management
- **design-system-pro**: Premium UI components

### License Terms
- ✅ Commercial use permitted
- ✅ Modification allowed
- ✅ Distribution to end users
- ❌ Redistribution prohibited
- ❌ Resale prohibited

### Contact
- Email: license@sugoude.pro
- Website: https://sugoude.pro/license
```

## 段階的展開プラン

### Phase 1: 試験販売（現在）
- **配布元**: sugoude.pro
- **構成**: 最小限
- **チェッカー**: なし
- **価格**: 手動管理

### Phase 2: 日本市場展開
- **配布元**: flapbase.jp
- **構成**: チェッカー追加
- **価格**: JPY対応
- **サポート**: 日本語

### Phase 3: グローバル展開
- **配布元**: flapbase.com
- **構成**: 完全自動化
- **価格**: 多通貨対応
- **サポート**: 多言語

## 再現手順

### 最小構成への戻し方
1. 不要ファイルを削除
   ```bash
   rm src/plugins/base/license-checker.ts
   rm src/config/distribution.ts
   rm src/components/common/LicenseNotice.tsx
   ```

2. package.json を簡素化
   ```bash
   # 配布設定を削除
   # チェッカー関連の依存関係を削除
   ```

3. ライセンスファイルのみ残す
   ```
   LICENSE
   LICENSE-COMMERCIAL.md
   ```

### 段階的機能追加
1. **Phase 2**: チェッカー追加
2. **Phase 3**: 配布設定追加
3. **Phase 4**: 自動化機能追加

## 注意事項
- 試験販売では手動ライセンス管理
- チェッカー機能は後から追加可能
- 配布URLは段階的に変更
- 価格設定は市場に応じて調整

---

**更新日**: 2025-01-XX
**現在の段階**: Phase 1 (試験販売)
**次の段階**: Phase 2 (日本市場展開)
