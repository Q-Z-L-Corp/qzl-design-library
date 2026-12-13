# Design system refactoring report

## Outcome

Completed the repository audit and implemented the confirmed P2 improvements documented in the [audit](./design-system-audit.md) and [roadmap](./design-system-roadmap.md). No P0 or P1 defects were confirmed. The changes preserve existing defaults and are not published.

The earlier `LinkButton` concern is resolved in the current package: `@qzlcorp/react@0.3.1` exports it, and its manifest and generated docs agree. The repository uses stable Changesets releases and is not in beta prerelease mode.

## Implemented changes

- **React and React Native:** Added forwarded refs to Button and IconButton. Added the optional `lg` IconButton size with a 48×48 target while retaining the existing default.
- **React Web styling:** Gated package hover effects behind fine-pointer hover, added pressed feedback, and put the package stylesheet in `@layer components` for predictable Tailwind v4 overrides.
- **Pointer interactions:** Changed Web Slider completion from separate mouse/touch listeners to `pointerup`, preventing duplicate completion callbacks from compatibility mouse events after touch.
- **Shared tokens:** Darkened light-theme `neutral.500`/`textSoft` to `#5f6b7b`. Added automated contrast checks for text/emphasis colors across built-in theme surfaces.
- **Core theme helper:** Falls back to system/light preference when browser storage is blocked, defaults to light if `matchMedia` is unavailable, and rethrows unexpected storage errors. Documented the behavior.
- **Docs generation:** Catalog counts and versions remain package-derived; removed the generation timestamp, made generated type signatures portable, and added checks against absolute local paths and stale catalog metadata.
- **Docs app:** Handles blocked theme persistence without aborting initialization; Escape returns focus from the mobile drawer to its trigger, whose expanded state and controlled sidebar are associated.
- **React Native example:** Uses a narrow-width layout to stack the header, metric cards, and sheet actions. Readmes clarify that responsiveness is composition-specific and that native activation should use platform events.

Changesets describe React and React Native enhancements as minor releases and core/tokens as patches. No release, version bump, or publish command was run.

## Verification

All final checks passed:

| Check | Result |
| --- | --- |
| `pnpm build` | Passed; package builds, React Native example type-check, and docs production build completed. |
| `pnpm test` | Passed: core 5, tokens 5, React 38, React Native 28, docs 11 tests. |
| `pnpm lint` | Passed across packages, docs, and example. |
| `pnpm --filter docs check:api-docs` | Passed; 1,777/1,777 API documentation checks. |
| `npm pack --dry-run` for tokens, core, React, and React Native | Passed for all four publishable packages. |
| `git diff --check` | Passed. |

The docs build emitted a warning because the environment sets `NODE_TLS_REJECT_UNAUTHORIZED=0`; the build still completed successfully. This is an environment setting, not a repository change.

## Limitations

No physical iOS/Android device test was possible. Earlier local browser interaction checks were unreliable because the browser harness failed to load client chunks, although direct local requests succeeded. Therefore, the library-side hover, pointer, focus, and responsive improvements are build/test verified but the reported physical-phone no-response symptom remains unverified. Retest the consuming app on real devices, then complete VoiceOver and TalkBack checks before claiming full assistive-technology coverage.
