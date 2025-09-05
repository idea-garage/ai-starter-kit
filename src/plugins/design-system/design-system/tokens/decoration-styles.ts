/**
 * 装飾的要素のスタイル定数定義
 * 単純な装飾要素用の統一されたスタイル
 */

// グラスカードスタイル（装飾用）
export const glassCardStyles = "backdrop-blur-lg bg-white/10 border border-white/20 rounded-lg transition-all duration-300";

// ホバー効果付きグラスカード
export const interactiveGlassCardStyles = `${glassCardStyles} cursor-pointer hover:border-[var(--color-accent)]/40 hover:bg-[var(--color-accent)]/5`;

// テキストスタイル
export const accentTextStyles = "text-[var(--color-accent)] font-medium transition-all duration-500 ease-in-out";

// グループホバー効果
export const groupHoverScaleStyles = "group-hover:scale-105";

// ミュートテキスト
export const mutedTextStyles = "text-muted-foreground";

// サイズ別パディング
export const paddingStyles = {
  sm: "p-2 sm:p-3",
  md: "p-3 sm:p-4",
  lg: "p-4 sm:p-6",
} as const;

// テキストサイズ
export const textSizeStyles = {
  xs: "text-xs sm:text-sm",
  sm: "text-sm",
  md: "text-base",
} as const;
