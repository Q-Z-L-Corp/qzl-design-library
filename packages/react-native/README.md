# @qzlcorp/react-native

React Native components that use shared design tokens and follow the same interaction intent where platform conventions allow.

Official documentation: [design.qz-l.com](https://design.qz-l.com).

The catalog provides React Native counterparts for shared Web components.

Data display includes `DataTable`, `MetricCard`, `BarChart`, `LineChart`, `AreaChart`, and `DonutChart`. The chart components use `react-native-svg` and retain readable labels and values alongside their visual marks.

This package is published on npm in the [@qzlcorp organization](https://www.npmjs.com/org/qzlcorp). Your application must provide React 19 and React Native 0.78 or later.

```sh
pnpm add @qzlcorp/react-native @react-native-community/slider react-native-svg
```

Components use React Native `View`, `Text`, `Pressable`, `TextInput`, and accessibility APIs. The chart components use `react-native-svg` for vector rendering. Props and behavior intentionally differ from the Web package where platform conventions require it. Install `@qzlcorp/tokens` directly when your application imports its APIs.

Use `ThemeProvider` to set a light or dark theme for a component subtree. To align controls with an app-specific accent palette, create a complete palette from the built-in semantic values and override the colors you need. A component's `theme` prop can still override the provider for an individual control.

```tsx
import { createReactNativeTheme, Slider, ThemeProvider } from '@qzlcorp/react-native';
import { reactNativeTokens } from '@qzlcorp/tokens';

const appTheme = createReactNativeTheme('dark', { primary: '#965eff' });

<ThemeProvider theme={appTheme}>
  <Slider label="Volume" value={50} onValueChange={setVolume} />
</ThemeProvider>;

const cardPadding = reactNativeTokens.spacing.md;
```

`reactNativeTokens` exposes numeric React Native dimensions derived from the shared CSS-pixel spacing, radius, and typography-size tokens. The original `qzlTokens` values remain CSS strings for Web consumers.

### Layout and touch behavior

Interactive controls use native `Pressable`, `TextInput`, and platform events such as `onPress`; applications should not add parallel touch handlers to those controls. Responsiveness is component-specific rather than automatic for every screen layout. Compose controls in flexible containers and use `useWindowDimensions` when a page needs to switch from side-by-side content to a stacked layout at narrow widths.

`FileUploadInput` delegates opening a document picker to the host app through `onPress`; provide the platform picker and pass selected names with `selectedFiles`. This avoids requiring a specific picker library.

For the Expo QR scanner only, add `expo-camera` and import its separate entry:

```sh
npx expo install expo-camera
```

```tsx
import { QrScanner } from '@qzlcorp/react-native/expo/qr-scanner';
```

The camera permission is requested after an explicit scan action. Scanned strings are returned to the caller; validate and display them before acting on them.

## License

MIT
