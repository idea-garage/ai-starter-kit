# Bananano テンプレートアプリ

Nano Banana(Gemini 2.5 Flash Image)による画像生成プラグインのテンプレートアプリです。
ご自由にカスタマイズしてご利用いただけます。

## 主な機能

- **AI画像生成**: Gemini 2.5 Flash Imageによる高品質な画像生成
- **画像編集**: 既存画像の編集・リミックス機能
- **画像合成**: 複数画像の合成機能
- **マイギャラリー**: 個人作品の管理
- **コミュニティギャラリー**: ユーザー作品の共有・いいね機能
- **公開設定**: プライベート/コミュニティ/一般公開の切り替え

## 技術スタック

- **フロントエンド**: React + TypeScript + Vite
- **バックエンド**: Supabase (PostgreSQL + Edge Functions)
- **AI**: Gemini 2.5 Flash Image / 2.5 Flash Lite
- **認証**: Supabase Auth
- **ストレージ**: Supabase Storage
- **デプロイ**: Cloudflare Pages

## セットアップ

詳細なセットアップ手順は [SETUP.md](./docs/SETUP.md) をご覧ください。

このアプリにはデモモードが搭載されており、実際のAPIキーやデータベース接続なしでアプリの機能を体験できます。
デフォルトはデモモードとなっており、簡単に実装モードに切り替えられます。

## カスタマイズ

カスタマイズ方法については [CUSTOMIZATION.md](./docs/CUSTOMIZATION.md) をご覧ください。

## ライセンス

MIT License