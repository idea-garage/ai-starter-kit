// デザインシステムユーティリティ関数

/**
 * クラス名を結合するユーティリティ関数
 * @param classes 結合するクラス名の配列または文字列
 * @returns 結合されたクラス名の文字列
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * 条件付きでクラス名を適用するユーティリティ関数
 * @param condition 条件
 * @param trueClass 条件が真の場合のクラス名
 * @param falseClass 条件が偽の場合のクラス名
 * @returns 適用されるクラス名
 */
export function conditionalClass(
  condition: boolean,
  trueClass: string,
  falseClass: string = ''
): string {
  return condition ? trueClass : falseClass;
}

/**
 * レスポンシブクラスを生成するユーティリティ関数
 * @param baseClass ベースクラス名
 * @param responsiveClasses レスポンシブクラスのオブジェクト
 * @returns レスポンシブクラスを含むクラス名の文字列
 */
export function responsiveClass(
  baseClass: string,
  responsiveClasses: Record<string, string>
): string {
  const classes = [baseClass];
  
  Object.entries(responsiveClasses).forEach(([breakpoint, className]) => {
    if (className) {
      classes.push(`${breakpoint}:${className}`);
    }
  });
  
  return classes.join(' ');
}

/**
 * アニメーション遅延クラスを生成するユーティリティ関数
 * @param delay 遅延時間（ミリ秒）
 * @returns アニメーション遅延クラス名
 */
export function animationDelay(delay: number): string {
  return `animation-delay-[${delay}ms]`;
}

/**
 * カスタムプロパティをCSS変数として設定するユーティリティ関数
 * @param properties カスタムプロパティのオブジェクト
 * @returns CSS変数を含むスタイルオブジェクト
 */
export function cssVariables(properties: Record<string, string | number>): React.CSSProperties {
  const style: React.CSSProperties = {};
  // 型安全にCSS変数をセット
  Object.entries(properties).forEach(([key, value]) => {
    (style as Record<string, string | number>)[`--${key}`] = value;
  });

  return style;
}

/**
 * デバイスサイズを判定するユーティリティ関数
 * @returns デバイスサイズの文字列
 */
export function getDeviceSize(): 'mobile' | 'tablet' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop';
  
  const width = window.innerWidth;
  
  if (width < 768) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

/**
 * ダークモードかどうかを判定するユーティリティ関数
 * @returns ダークモードかどうか
 */
export function isDarkMode(): boolean {
  if (typeof window === 'undefined') return false;
  
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/**
 * フォーカス可能な要素を取得するユーティリティ関数
 * @param container コンテナ要素
 * @returns フォーカス可能な要素の配列
 */
export function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const focusableSelectors = [
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    'a[href]',
    '[tabindex]:not([tabindex="-1"])',
    '[contenteditable="true"]',
  ];
  
  return Array.from(container.querySelectorAll(focusableSelectors.join(', '))) as HTMLElement[];
}

/**
 * キーボードナビゲーション用のフォーカス管理
 * @param container コンテナ要素
 * @param direction フォーカス移動方向
 */
export function manageFocus(
  container: HTMLElement,
  direction: 'next' | 'previous' = 'next'
): void {
  const focusableElements = getFocusableElements(container);
  
  if (focusableElements.length === 0) return;
  
  const currentIndex = focusableElements.findIndex(el => el === document.activeElement);
  let nextIndex: number;
  
  if (direction === 'next') {
    nextIndex = currentIndex < focusableElements.length - 1 ? currentIndex + 1 : 0;
  } else {
    nextIndex = currentIndex > 0 ? currentIndex - 1 : focusableElements.length - 1;
  }
  // フォーカス可能な要素が存在する場合のみフォーカスを移動
  if (focusableElements[nextIndex]) {
    focusableElements[nextIndex].focus();
  }
}
