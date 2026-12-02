import React from 'react';
import { View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { useThemeColors, type ReactNativeTheme } from '../theme.js';

/** Props for an accessibility-hidden loading placeholder. */
export interface SkeletonProps {
  /** Renders a 40-by-40 circular placeholder instead of the full-width bar. @default false */
  circle?: boolean;
  /** Palette used for the placeholder surface. Defaults to the nearest ThemeProvider, or to 'light' if none is present */
  theme?: ReactNativeTheme;
  /** Style applied to the placeholder view. */
  style?: StyleProp<ViewStyle>;
}

/**
 * Renders a static loading placeholder hidden from platform accessibility services.
 *
 * @example
 * <Skeleton />
 * <Skeleton circle />
 */
export function Skeleton({ circle = false, theme, style }: SkeletonProps) {
  const colors = useThemeColors(theme);
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[{ width: circle ? 40 : '100%', height: circle ? 40 : 14, borderRadius: circle ? 20 : 8, backgroundColor: colors.surfaceMuted }, style]}
    />
  );
}
