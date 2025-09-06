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

# 基本設定
DIST_DIR="../output"
PROJECT_NAME=$(basename "$PWD")
CONFIG_NAME="${1:--no-admin}"  # デフォルトは管理画面除外
WORK_FOLDER_NAME="${PROJECT_NAME}${CONFIG_NAME}-$(date +%Y%m%d-%H%M%S)"
WORK_DIR="$DIST_DIR/$WORK_FOLDER_NAME"
ZIP_NAME="$DIST_DIR/${PROJECT_NAME}${CONFIG_NAME}-$(date +%Y%m%d-%H%M%S).zip"

# 1. 作業フォルダを作成
echo "📁 作業フォルダを作成: $WORK_DIR"
mkdir -p "$WORK_DIR"

# 2. 設定説明を取得
get_config_description() {
    local config_name=$1
    
    case $config_name in
        "-no-admin")
            echo "管理画面以外"
            ;;
        "-minimal")
            echo "最小限（商用プラグイン除外）"
            ;;
        *)
            echo "管理画面以外"
            ;;
    esac
}

CONFIG_DESC=$(get_config_description "$CONFIG_NAME")

# 3. 除外設定を適用してzip作成
echo "📦 配布用zipを作成中..."
echo "📋 除外設定: $CONFIG_NAME ($CONFIG_DESC)"


# zip作成
if [ "$CONFIG_NAME" = "-minimal" ]; then
    # 最小限の設定（商用プラグイン除外）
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
        -x "docs/PAT_SETUP.md" \
        -x "supabase/schemas/*" \
        -x "supabase/seeds/*" \
        -x "src/plugins/design-system/*" \
        -x "src/features/appadmin/*" \
        -x "src/plugins/admin-user-management/*" \
        -x "supabase/functions/admin-api-proxy/*" \
        -x "supabase/functions/admin-user-management/*"
else
    # デフォルト：管理画面以外の設定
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
        -x "docs/PAT_SETUP.md" \
        -x "supabase/schemas/*" \
        -x "supabase/seeds/*" \
        -x "src/plugins/design-system/*" \
        -x "src/features/appadmin/*" \
        -x "src/plugins/admin-user-management/*" \
        -x "supabase/functions/admin-api-proxy/*" \
        -x "supabase/functions/admin-user-management/*"
fi

echo "✅ zipファイルを作成: $ZIP_NAME"
echo "📁 ファイルサイズ: $(du -h "$ZIP_NAME" | cut -f1)"

# 4. zipを作業フォルダに展開
echo "📂 zipを展開中..."
cd "$WORK_DIR"
unzip -q "../$(basename "$ZIP_NAME")"

# 5. 依存関係をインストール
echo "📦 依存関係をインストール中..."
npm install

# 6. ビルドテスト
echo "🔨 ビルドテストを実行中..."
npm run build

# 7. 開発サーバー起動テスト（バックグラウンド）
echo "🚀 開発サーバーを起動中..."
npm run dev &
DEV_PID=$!

# 8. サーバー起動を待機
echo "⏳ サーバー起動を待機中..."
sleep 10

# 9. サーバーが起動しているかチェック
if curl -s http://localhost:8080 > /dev/null; then
    echo "✅ 開発サーバーが正常に起動しました"
    echo "🌐 アクセス: http://localhost:8080"
    echo ""
    echo "📋 動作確認項目:"
    echo "  - ページが正常に表示されるか"
    echo "  - 除外したプラグインが表示されないか"
    echo "  - 除外した機能が動作しないか"
    echo "  - Supabase接続エラーは環境変数未設定のため正常"
    echo ""
    echo "⏹️  テストを停止するには Ctrl+C を押してください"
    echo "🧹 クリーンアップは手動で実行してください"
    
    # ユーザーの入力を待機
    read -p "テスト完了後、Enterキーを押してください..."
    
    # サーバーを停止
    kill $DEV_PID 2>/dev/null || true
else
    echo "❌ 開発サーバーの起動に失敗しました"
    kill $DEV_PID 2>/dev/null || true
    exit 1
fi

# 10. クリーンアップ
echo ""
echo "🧹 クリーンアップ中..."
WORK_DIR_ABS=$(realpath "$WORK_DIR")
echo "🗑️  削除対象: $WORK_DIR_ABS"
rm -rf "$WORK_DIR_ABS"
echo "✅ 作業フォルダを削除しました"

echo "🎉 動作確認が完了しました！"
echo "📁 作業フォルダ: $WORK_DIR (削除済み)"
echo "📦 配布パッケージ: $ZIP_NAME (保存済み)"
echo "🔧 使用設定: $CONFIG_NAME"
