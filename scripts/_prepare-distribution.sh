#!/bin/bash

# 配布準備スクリプト
# 配布用zip作成を自動化
#
# 実行方法:
# 1. npm run prepare-dist
# 2. または直接実行: ./scripts/prepare-distribution.sh
#
# 作成されるファイル:
# - project-name-YYYYMMDD-HHMMSS.zip

set -e

echo "🚀 配布準備を開始します..."

# 1. 配布用zipファイルを作成
echo "📦 配布用zipファイルを作成中..."
PROJECT_NAME=$(basename "$PWD")
ZIP_NAME="../${PROJECT_NAME}-$(date +%Y%m%d-%H%M%S).zip"

# 配布に含めないファイルを除外してzip作成
zip -r "$ZIP_NAME" . \
    -x ".git/*" \
    -x "node_modules/*" \
    -x "dist/*" \
    -x "*.log" \
    -x ".DS_Store" \
    -x "scripts/*" \
    -x "*.sh" \
    -x ".env" \
    -x ".env.*" \
    -x "bun.lockb" \
    -x "package-lock.json" \
    -x "*.local" \
    -x ".vscode/*" \
    -x ".cursor/*" \
    -x ".idea/*" \
    -x ".dev/*" \
    -x "sugoude_copy/*" \
    -x "supabase/schemas/*" \
    -x "supabase/seeds/*" \
    -x "src/plugins/design-system/*" \
    # -x "src/plugins/gemini-images/*" \    # AI画像生成プラグインを除外する場合
    # -x "src/plugins/stripe-payment/*" \   # 決済プラグインを除外する場合
    # -x "src/plugins/resend-email/*" \    # メールプラグインを除外する場合
    # -x "src/features/appadmin/*" \         # 管理画面を除外する場合
    # -x "src/features/bananano-demo/*" \    # デモ機能を除外する場合

echo "✅ 配布用zipファイルを作成しました: $ZIP_NAME"
echo "📁 ファイルサイズ: $(du -h "$ZIP_NAME" | cut -f1)"

echo "🎉 配布準備が完了しました！"
echo "📤 配布ファイル: $ZIP_NAME"
