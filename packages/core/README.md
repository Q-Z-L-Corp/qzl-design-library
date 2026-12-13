# @qzlcorp/core

Shared helpers used by the QZL Design Library component packages.

Official documentation: [design.qz-l.com](https://design.qz-l.com).

This supporting package is published on npm in the [@qzlcorp organization](https://www.npmjs.com/org/qzlcorp). Application developers typically install `@qzlcorp/react` or `@qzlcorp/react-native` instead.

```sh
pnpm add @qzlcorp/core
```

The package currently provides bounded numeric values, class-name composition, theme preference helpers, and a safe block parser used by the Markdown editors. The parser returns data structures; render its text fields as text rather than injecting HTML.

`getThemeModePreference()` returns `light` during server rendering, otherwise prefers a valid `qzl-theme-mode` browser-storage value and falls back to the system preference when storage is blocked (or to `light` when `matchMedia` is unavailable).

## License

MIT
