/**
 * カードスタイル定数定義
 * デザインシステムに基づいた統一されたカードスタイル
 */

// ベーススタイル
export const cardBaseStyles = "rounded-lg border bg-card text-card-foreground shadow-sm";

// バリアント別スタイル
export const cardVariantStyles = {
  // デフォルト - 標準カード
  default: "bg-background border-border",
  
  // グラス - ガラスモーフィズム効果
  glass: "backdrop-blur-lg bg-white/10 border-white/20 text-white",
  
  // アウトライン - ボーダーのみ
  outline: "bg-transparent border-border-primary",
  
  // フラット - ボーダーなし
  flat: "border-transparent bg-secondary-100",
  
  // エレベート - 影付き
  elevated: "shadow-lg border-border-primary",
} as const;

// サイズ別スタイル
export const cardSizeStyles = {
  sm: "p-3",
  default: "p-6",
  lg: "p-8",
} as const;
