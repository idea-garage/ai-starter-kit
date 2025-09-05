/**
 * スペーシング定義
 * 8pxグリッドシステムをベースとした統一されたスペーシング
 */

export const spacing = {
  // Base spacing units (8px grid)
  0: '0px',
  1: '0.25rem',  // 4px
  2: '0.5rem',   // 8px
  3: '0.75rem',  // 12px
  4: '1rem',     // 16px
  5: '1.25rem',  // 20px
  6: '1.5rem',   // 24px
  7: '1.75rem',  // 28px
  8: '2rem',     // 32px
  9: '2.25rem',  // 36px
  10: '2.5rem',  // 40px
  11: '2.75rem', // 44px
  12: '3rem',    // 48px
  14: '3.5rem',  // 56px
  16: '4rem',    // 64px
  20: '5rem',    // 80px
  24: '6rem',    // 96px
  28: '7rem',    // 112px
  32: '8rem',    // 128px
  36: '9rem',    // 144px
  40: '10rem',   // 160px
  44: '11rem',   // 176px
  48: '12rem',   // 192px
  52: '13rem',   // 208px
  56: '14rem',   // 224px
  60: '15rem',   // 240px
  64: '16rem',   // 256px
  72: '18rem',   // 288px
  80: '20rem',   // 320px
  96: '24rem',   // 384px
} as const;

// Semantic spacing
export const semanticSpacing = {
  // Component internal spacing
  component: {
    xs: spacing[1],   // 4px - 非常に密な要素間
    sm: spacing[2],   // 8px - 密な要素間
    md: spacing[3],   // 12px - 標準的な要素間
    lg: spacing[4],   // 16px - 緩い要素間
    xl: spacing[6],    // 24px - 非常に緩い要素間
  },

  // Layout spacing
  layout: {
    xs: spacing[4],   // 16px - セクション内の要素間
    sm: spacing[6],   // 24px - セクション間
    md: spacing[8],   // 32px - 大きなセクション間
    lg: spacing[12],  // 48px - ページセクション間
    xl: spacing[16],  // 64px - 大きなページセクション間
  },

  // Container spacing
  container: {
    padding: spacing[4],     // 16px - コンテナの内側余白
    margin: spacing[6],      // 24px - コンテナの外側余白
    gap: spacing[4],         // 16px - コンテナ内の要素間隔
  },

  // Form spacing
  form: {
    fieldGap: spacing[4],    // 16px - フォームフィールド間
    labelGap: spacing[2],    // 8px - ラベルとフィールド間
    groupGap: spacing[6],    // 24px - フォームグループ間
  },
} as const;

// Border radius
export const borderRadius = {
  none: '0px',
  sm: '0.125rem',   // 2px
  base: '0.25rem',  // 4px
  md: '0.375rem',   // 6px
  lg: '0.5rem',     // 8px
  xl: '0.75rem',    // 12px
  '2xl': '1rem',    // 16px
  '3xl': '1.5rem',  // 24px
  full: '9999px',
} as const;

// Shadows
export const shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  base: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
  glow: '0 0 30px hsl(270 100% 75% / 0.4)',
  glass: '0 8px 32px hsl(240 15% 8% / 0.5)',
} as const;
