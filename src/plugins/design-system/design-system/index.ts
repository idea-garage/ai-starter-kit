/**
 * デザインシステムの統合エクスポート
 * 全てのデザインシステムコンポーネントとトークンを一箇所からアクセス可能にする
 */

// デザイントークン
export * from './tokens';

// コンポーネント
export * from './components';

// スタイル（インポート用）
import './styles/globals.css';

// デザインシステムのバージョン
export const DESIGN_SYSTEM_VERSION = '1.0.0';

// デザインシステムの設定
export const designSystemConfig = {
  version: DESIGN_SYSTEM_VERSION,
  theme: 'mystical', // mystical, modern, minimal
  colorScheme: 'dark', // light, dark, auto
  animations: true,
  glassMorphism: true,
} as const;
