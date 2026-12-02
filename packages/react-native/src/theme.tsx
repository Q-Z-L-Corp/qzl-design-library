import React, { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import { themes } from '@qzlcorp/tokens';
import type { ThemeName, ThemeTokens } from '@qzlcorp/tokens';

/** A built-in theme name or a complete semantic color palette. */
export type ReactNativeTheme = ThemeName | ThemeTokens;

const ThemeContext = createContext<ReactNativeTheme>('light');

/** Props for the React Native theme context provider. */
export interface ThemeProviderProps {
  /** Theme name or complete semantic palette inherited by child components. */
  theme: ReactNativeTheme;
  /** Components that inherit this theme. */
  children: ReactNode;
}

/**
 * Provides a theme to all nested React Native components unless a component overrides it.
 *
 * @example
 * <ThemeProvider theme="dark"><Button title="Continue" /></ThemeProvider>
 */
export function ThemeProvider({ theme, children }: ThemeProviderProps) {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

/**
 * Creates a complete semantic palette by overriding selected colors in a built-in theme.
 * @param mode - Built-in palette whose remaining semantic values should be retained.
 * @param overrides - Semantic color values that take precedence over the built-in palette.
 * @returns A complete palette accepted by `ThemeProvider` and component `theme` props.
 * @example
 * ```ts
 * const brandTheme = createReactNativeTheme('light', { primary: '#682cd6' });
 * ```
 */
export function createReactNativeTheme(
  mode: ThemeName,
  overrides: Partial<ThemeTokens> = {}
): ThemeTokens {
  return { ...themes[mode], ...overrides };
}

/** Resolves an explicit component theme or the nearest provider's theme. */
export function useThemeColors(theme?: ReactNativeTheme): ThemeTokens {
  const inheritedTheme = useContext(ThemeContext);
  const selectedTheme = theme ?? inheritedTheme;
  return typeof selectedTheme === 'string' ? themes[selectedTheme] : selectedTheme;
}
