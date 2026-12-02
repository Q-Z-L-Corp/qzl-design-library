# @qzlcorp/tokens

Shared design tokens and semantic light and dark theme values for QZL Design Library.

Official documentation: [design.qz-l.com](https://design.qz-l.com).

This package is published on npm in the [@qzlcorp organization](https://www.npmjs.com/org/qzlcorp).

```sh
pnpm add @qzlcorp/tokens
```

```ts
import { getThemeCssVariables, qzlTokens, reactNativeTokens, themes } from '@qzlcorp/tokens';

const brandBlue = qzlTokens.colors.brand[500];
const darkTheme = themes.dark;
const nativeCardPadding = reactNativeTokens.spacing.md;
const cssVariables = getThemeCssVariables('light', {
  '--qzl-primary': '#1b61f2'
});
```

The package exports shared token objects, numeric React Native dimensions, and a typed helper that maps semantic theme values to CSS custom properties. Optional variable overrides take precedence over the selected theme. `qzlTokens` retains CSS-pixel strings; `reactNativeTokens` converts spacing, radius, and typography sizes to numbers suitable for React Native styles.

## License

MIT
