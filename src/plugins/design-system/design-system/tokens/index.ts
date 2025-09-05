/**
 * デザイントークンの統合エクスポート
 * 全てのデザイントークンを一箇所からアクセス可能にする
 */

import { colors } from './colors';
import { spacing } from './spacing';
import { typography } from './typography';
import { animations } from './animations';
import { buttonBaseStyles, buttonVariantStyles, buttonSizeStyles, buttonUtilityStyles } from './button-styles';
import { cardBaseStyles, cardVariantStyles, cardSizeStyles } from './card-styles';
import { inputBaseStyles, inputVariantStyles, inputSizeStyles, inputStateStyles } from './input-styles';
import { glassCardStyles, interactiveGlassCardStyles, accentTextStyles, groupHoverScaleStyles, mutedTextStyles, paddingStyles, textSizeStyles } from './decoration-styles';

export { colors, cssVariables } from './colors';
export { typography, textStyles } from './typography';
export { spacing, semanticSpacing, borderRadius, shadows } from './spacing';
export { animations } from './animations';
export { buttonBaseStyles, buttonVariantStyles, buttonSizeStyles, buttonUtilityStyles } from './button-styles';
export { cardBaseStyles, cardVariantStyles, cardSizeStyles } from './card-styles';
export { inputBaseStyles, inputVariantStyles, inputSizeStyles, inputStateStyles } from './input-styles';
export { glassCardStyles, interactiveGlassCardStyles, accentTextStyles, groupHoverScaleStyles, mutedTextStyles, paddingStyles, textSizeStyles } from './decoration-styles';

// デザイントークンの型定義
export type ColorToken = keyof typeof colors;
export type SpacingToken = keyof typeof spacing;
export type TypographyToken = keyof typeof typography.fontSize;
export type AnimationToken = keyof typeof animations.presets;
