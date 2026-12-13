# QZL Design Library audit

## Executive summary

No P0 or P1 defects were confirmed in the inspected repository. The confirmed P2 findings are addressed in this working tree: Web hover states are capability-gated, `Slider` commits pointer interactions once, Button and IconButton expose refs on both platforms, icon controls can use a 48px target, component CSS is layered for Tailwind v4 consumers, generated docs are package-derived and portable, theme preference lookup tolerates blocked browser storage, the light-theme soft-text token meets contrast on semantic surfaces, and narrow React Native example layouts stack.

The earlier `LinkButton` release concern is resolved: the local Web package exports it, generated docs include it, and the current npm latest `@qzlcorp/react@0.3.1` matches the repository manifest. The docs site advertises 51 Web components and 48 React Native components; React Native's QR scanner is an optional Expo entry.

These changes are not published yet. Changesets are present for the affected publishable packages. The repository is configured for stable releases, not active beta prereleases.

## Scope and evidence

The audit covered the Web and React Native package APIs and representative implementations, shared core and token utilities, component tests, generated API and component catalogs, docs-site navigation/layout, package manifests, CI and release workflows, and the React Native example app. The component registry is generated from package exports and declarations; generated API examples are type-checked for both platforms. Source review and automated tests are not a substitute for VoiceOver/TalkBack or physical-device testing.

Workspace versions at audit time: `@qzlcorp/react` 0.3.1, `@qzlcorp/react-native` 0.4.0, `@qzlcorp/core` 0.3.0, and `@qzlcorp/tokens` 0.4.0. CI uses Node 24 and pnpm 10.15.0. Stable release publishing is Changesets-based and uses npm Trusted Publishing; [publishing instructions](../PUBLISHING.md) confirm no beta prerelease state is configured.

## Component inventory

The generated [component registry](../apps/docs/app/generated/component-registry.json) includes 51 Web components, 48 React Native components, and one optional React Native component. All catalog entries have generated API data, examples, and Web previews where applicable. The [API JSDoc report](../apps/docs/api-docs-coverage.md) checks 1,777/1,777 documentation requirements. The [component coverage report](../apps/docs/docs-coverage.md) currently marks accessibility and related-component guidance as not authored or verified; those marks are not represented here as a completed assistive-technology audit.

| Category | Components | Web | React Native |
| --- | --- | :---: | :---: |
| Actions | Button, IconButton, LinkButton | Yes | Button, IconButton |
| Forms | FileUploadInput, FormField, HelperText, Input, Select, Slider, Stepper, Textarea | All | All except FormField |
| Selection | Checkbox, RadioGroup, SegmentedButtons, SelectCard, StarRating, Switch | All | All |
| Feedback | Alert, Badge, Indicator, Progress, Skeleton, Spinner, SteppedProgressBar, Toast | All | All |
| Layout | Accordion, Avatar, Card, Divider, Tag, Typography | All | All |
| Navigation | Breadcrumbs, Carousel, DropdownMenu, NavigationMenu, Pagination, Pips, Tabs | All | All |
| Overlays | BottomSheet, Dialog, Popover, SideSheet, Tooltip | All | All |
| Data display | AreaChart, BarChart, DataTable, DonutChart, LineChart, MetricCard | All | All |
| Advanced | MarkdownEditor, QrScanner | All | MarkdownEditor; QrScanner is optional |

### Cross-component assessment

- **API and reuse:** Components expose platform-appropriate props and use shared semantic tokens/themes. Web and React Native deliberately use native platform controls rather than a blanket cross-platform event abstraction. `FormField` composes Web form labels and descriptions; React Native file-picker integration remains host-owned.
- **Accessibility:** Web controls generally preserve HTML semantics and expose labels, states, and focus styling; React Native controls use native `Pressable`, `TextInput`, and accessibility roles/states. Modal, tab, form, chart, and icon-control patterns have focused coverage. The repository does not yet claim per-component manual screen-reader verification.
- **Tests:** Package tests cover representative interactions and regressions, while generated examples type-check across the full catalog. Current suite coverage is not exhaustive behavior coverage for every component.
- **Responsive behavior:** Responsiveness is component-specific, not automatic for every composition. Web `DataTable` offers an opt-in mobile card layout, overlays constrain their dimensions, and the docs app has responsive breakpoints. React Native examples now switch selected side-by-side content to a stacked layout at narrow widths. Consumers remain responsible for page-level responsive composition.
- **Touch behavior:** Web components rely on native browser click/input semantics; mobile browsers synthesize clicks for taps. A blanket touch-handler layer would risk duplicate actions. React Native controls use `onPress`. The Web range `Slider` uses pointer events for commit notifications so touch and compatibility mouse events do not invoke the callback twice.

## Prioritized findings and disposition

| Priority | Finding | Evidence and impact | Disposition |
| --- | --- | --- | --- |
| P2 | Hover motion could stick on touch, and package CSS could outrank consumer utilities. | Web package hover selectors were unconditional and the stylesheet was unlayered. | In [styles.css](../packages/react/src/styles.css), hover-only styles are inside `(hover: hover) and (pointer: fine)`, buttons have a pressed state, and package rules are in `@layer components`. |
| P2 | Button and IconButton did not accept refs; icon targets were fixed at 40×40. | Consumers could not use normal focus management and had no larger built-in target. | [Web](../packages/react/src/components/button.tsx) and [React Native](../packages/react-native/src/components/button.tsx) implementations forward refs; IconButton supports a 48×48 `lg` target while preserving the 40×40 default. |
| P2 | Web Slider used separate touch-end and mouse-up commit handlers. | Compatibility mouse events following touch can produce duplicate completion callbacks. | [Slider](../packages/react/src/components/slider.tsx) uses `pointerup`; [tests](../packages/react/test/components.test.tsx) cover pointer, compatibility mouse, and keyboard release. |
| P2 | Light-theme `textSoft` missed normal-text contrast on some semantic surfaces. | `#68758a` measured 4.15:1 against `backgroundStrong` (`#edf2fa`). | [Tokens](../packages/tokens/src/index.ts) now use `#5f6b7b`; the [contrast test](../packages/tokens/test/index.test.mjs) verifies at least 4.5:1, with a 4.82:1 measured minimum. |
| P2 | Theme preference lookup could fail when browser storage is blocked; `matchMedia` was assumed available. | [Core](../packages/core/src/index.ts) accessed both APIs without a fallback. The [docs app](../apps/docs/app/docs-app.tsx) also accessed storage directly. | Core falls back to system preference/light only for storage `SecurityError`, defaults to light without `matchMedia`, and rethrows unexpected errors. The docs app reports unavailable theme persistence instead of aborting initialization. |
| P2 | Generated docs contained a timestamp and machine-specific TypeScript paths. | Re-running generation caused noisy diffs and leaked local dependency paths into generated API signatures. | [The generator](../apps/docs/scripts/generate-component-registry.mjs) removes the timestamp and formats aliases portably; [tests](../apps/docs/test/component-registry.test.mjs) check synchronization and path portability. |
| P2 | The mobile docs drawer could hide the currently focused search field on Escape. | The search received focus from the mobile shortcut, but closing the drawer did not restore focus. | The [docs app](../apps/docs/app/docs-app.tsx) restores focus to the menu trigger; the trigger identifies its controlled sidebar. |
| P2 | The React Native example kept metric cards and two sheet actions in a row at narrow widths. | Long labels and cards could compete for limited screen width. | The [example app](../examples/react-native/App.tsx) switches those groups and its header to a stacked layout below 380px. |

There are no confirmed P0/P1 findings in this audit. The original physical-phone no-response symptom is not proven fixed by these changes; the library still relies on standard browser activation semantics, and the app's event wiring and physical device behavior require separate testing.

## Remaining verification

- Test the consuming app on physical iOS and Android devices, including touch activation, focus restoration, safe-area placement, and narrow widths.
- Run VoiceOver and TalkBack checks for interactive components and document verified component-specific guidance.
- Continue expanding focused component behavior tests where real defects or usage needs are identified; do not treat generated example compilation as runtime interaction coverage.
