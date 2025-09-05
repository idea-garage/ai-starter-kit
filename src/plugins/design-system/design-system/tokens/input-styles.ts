/**
 * インプットスタイル定数定義
 * デザインシステムに基づいた統一されたインプットスタイル
 */

// ベーススタイル
export const inputBaseStyles = "flex w-full rounded-lg border px-3 py-2 text-sm transition-all duration-300 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

// バリアント別スタイル
export const inputVariantStyles = {
  // デフォルト - 標準的なインプット
  default: "border-[var(--color-border)] bg-background hover:border-[var(--color-border)] focus-visible:ring-[var(--color-primary)]",
  
  // グラス - ガラスモーフィズム効果
  glass: "backdrop-blur-lg bg-white/10 border-white/20 text-white placeholder:text-white/70 focus-visible:ring-white/50",
  
  // アウトライン - ボーダーのみ
  outline: "border-[var(--color-border)] bg-transparent hover:bg-secondary-50 focus-visible:ring-[var(--color-primary)]",
  
  // フラット - ボーダーなし
  flat: "border-transparent bg-secondary-100 hover:bg-secondary-200 focus-visible:ring-[var(--color-primary)]",
} as const;

// サイズ別スタイル
export const inputSizeStyles = {
  sm: "h-8 px-2 text-xs",
  default: "h-10 px-3",
  lg: "h-12 px-4 text-base",
} as const;

// 状態別スタイル
export const inputStateStyles = {
  error: "border-[var(--color-error-500)] focus-visible:ring-[var(--color-error-500)]",
  success: "border-[var(--color-success-500)] focus-visible:ring-[var(--color-success-500)]",
  normal: "",
} as const;
