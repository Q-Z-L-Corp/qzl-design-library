import React from 'react';
import { Pressable, Text } from 'react-native';
import type { PressableProps, StyleProp, ViewStyle } from 'react-native';
import { useThemeColors, type ReactNativeTheme } from '../theme.js';

/** Supported icon button target sizes. */
export type IconButtonSize = 'md' | 'lg';

/** Props for an icon-only React Native pressable. */
export interface IconButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  /** Accessible name announced for the button. */
  label: string;
  /** Icon or other node shown inside the button. */
  children: React.ReactNode;
  /** Foreground color treatment. @default 'neutral' */
  variant?: 'neutral' | 'primary' | 'danger';
  /** Target size of the icon button. @default 'md' */
  size?: IconButtonSize;
  /** Palette used for button border and icon color. Defaults to the nearest ThemeProvider, or to 'light' if none is present */
  theme?: ReactNativeTheme;
  /** Style applied to the pressable. */
  style?: StyleProp<ViewStyle>;
}

/**
 * Renders a compact React Native button whose accessible name comes from `label`.
 *
 * @example
 * <IconButton label="Add item" onPress={addItem}>＋</IconButton>
 */
export const IconButton: React.ForwardRefExoticComponent<IconButtonProps & React.RefAttributes<React.ComponentRef<typeof Pressable>>> =
  React.forwardRef<React.ComponentRef<typeof Pressable>, IconButtonProps>(
    function IconButton(
      {
        label,
        children,
        variant = 'neutral',
        size = 'md',
        theme,
        style,
        ...props
      }: IconButtonProps,
      ref
    ) {
      const colors = useThemeColors(theme);
      const color = variant === 'primary' ? colors.primary : variant === 'danger' ? colors.danger : colors.text;
      return (
        <Pressable
          ref={ref}
          accessibilityRole="button"
          accessibilityLabel={label}
          style={({ pressed }) => [{ width: size === 'lg' ? 48 : 40, height: size === 'lg' ? 48 : 40, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.surface, opacity: pressed ? 0.7 : 1 }, style]}
          {...props}
        >
          {typeof children === 'string' || typeof children === 'number'
            ? <Text style={{ color, fontSize: 18 }}>{children}</Text>
            : children}
        </Pressable>
      );
    }
  );
