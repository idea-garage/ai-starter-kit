/**
 * ボタンスタイル定数定義
 * デザインシステムに基づいた統一されたボタンスタイル
 */

// ベーススタイル
export const buttonBaseStyles = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";

// バリアント別スタイル
export const buttonVariantStyles = {
  // デフォルト - プライマリカラー
  default: "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-600)] hover:shadow-lg active:scale-95",
  
  // アウトライン - ボーダーのみ
  outline: "border-2 border-solid border-gray-400 bg-transparent text-foreground hover:bg-accent/5 hover:text-accent",
  
  // ゴースト - 背景なし
  ghost: "text-foreground hover:bg-secondary-100 hover:text-secondary-900",
  
  // グラス - ガラスモーフィズム効果
  glass: "backdrop-blur-lg bg-white/10 border border-input text-white hover:bg-white/20 hover:shadow-glow",
  
  // ヒーロー - グラデーション + グロー効果
  hero: "bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] text-white hover:scale-105 font-semibold",
  
  // 破壊的 - エラー・削除用
  destructive: "bg-[var(--color-error-500)] text-white hover:bg-[var(--color-error-600)] hover:shadow-lg active:scale-95",
  
  // 成功 - 成功アクション用
  success: "bg-[var(--color-success-500)] text-white hover:bg-[var(--color-success-600)] hover:shadow-lg active:scale-95",
  
  // 警告 - 警告アクション用
  warning: "bg-[var(--color-warning-500)] text-white hover:bg-[var(--color-warning-600)] hover:shadow-lg active:scale-95",
  
  // 情報 - 情報表示用
  info: "bg-[var(--color-info-500)] text-white hover:bg-[var(--color-info-600)] hover:shadow-lg active:scale-95",
} as const;

// サイズ別スタイル
export const buttonSizeStyles = {
  xs: "h-8 px-2 text-xs",
  sm: "h-9 px-3 text-sm",
  default: "h-10 px-4 py-2",
  lg: "h-11 px-6 text-base",
  xl: "h-12 px-8 text-lg",
  icon: "h-10 w-10",
  "icon-sm": "h-8 w-8",
  "icon-lg": "h-12 w-12",
} as const;

// その他のスタイル
export const buttonUtilityStyles = {
  fullWidth: "w-full",
  loading: "cursor-wait",
} as const;
