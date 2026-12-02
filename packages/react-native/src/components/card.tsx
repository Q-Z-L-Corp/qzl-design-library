import React from 'react';
import { View } from 'react-native';
import type { ViewProps } from 'react-native';
import { useThemeColors, type ReactNativeTheme } from '../theme.js';

/** Props for a themed content container. */
export interface CardProps extends ViewProps {
  /** Adds platform elevation when true. @default true */
  elevated?: boolean;
  /** Palette used for the border and surface. Defaults to the nearest ThemeProvider, or to 'light' if none is present */
  theme?: ReactNativeTheme;
}

/**
 * Provides a padded React Native view with a themed surface and optional elevation.
 *
 * @example
 * <Card><Text>Account details</Text></Card>
 */
export function Card({ elevated = true, theme, style, ...props }: CardProps) {
  const colors = useThemeColors(theme);

  return (
    <View
      style={[
        {
          padding: 16,
          borderWidth: 1,
          borderColor: colors.border,
          borderRadius: 18,
          backgroundColor: colors.surface,
          ...(elevated ? { elevation: 3 } : {})
        },
        style
      ]}
      {...props}
    />
  );
}
