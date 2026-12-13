# QZL Design Library roadmap

## Prioritization

- **P0:** Release-blocking breakage or severe accessibility/security failure.
- **P1:** High-impact defect affecting common use or a major supported platform.
- **P2:** Moderate reliability, accessibility, compatibility, or developer-experience issue.
- **P3:** Valuable follow-up without a confirmed current release blocker.

No P0 or P1 items were confirmed in the audit. The items below distinguish completed P2 work from follow-up validation; this repository remains on stable releases and is not in Changesets prerelease mode.

## Completed P2 work in this changeset

1. **Pointer-safe Web interactions:** Gate hover-only styles on fine-pointer hover, add pressed feedback, and use one `pointerup` path for Slider completion rather than separate touch/mouse callbacks.
2. **Focus and target sizing:** Forward refs from Web and React Native Button/IconButton and offer an optional 48px IconButton target without changing the existing default.
3. **CSS integration:** Put package rules in the `components` cascade layer so consumer utilities can override them predictably.
4. **Accessible theme colors:** Meet 4.5:1 normal-text contrast for text/emphasis tokens against the built-in semantic surfaces.
5. **Storage resilience:** Fall back from blocked browser storage to system/light theme preference, guard missing `matchMedia`, and surface docs-site persistence unavailability.
6. **Docs/release synchronization:** Derive component counts and versions from package exports/manifests, remove nondeterministic generated timestamps, and prevent absolute local paths in generated API signatures.
7. **Responsive examples and focus:** Stack the React Native example's narrow-screen header, metrics, and actions; restore focus when the docs mobile navigation closes.

## P3 follow-up

| Work | Rationale | Exit criteria |
| --- | --- | --- |
| Manual accessibility verification | Generated API documentation and source semantics do not prove screen-reader behavior. | Record VoiceOver and TalkBack results for controls, forms, charts, tabs, dialogs, sheets, and menus; add guidance only after verification. |
| Physical-device interaction checks | The local browser harness was unreliable and no physical phone was available during this audit. | Verify tap activation, Slider completion, menu focus, safe areas, orientation changes, and 320–380px layouts on representative iOS/Android devices. |
| Extend refs selectively | Button/IconButton ref gaps are fixed; form controls may need refs for focus-on-error and integrations. | Add refs to controls only with a concrete supported use case, typed API, and focus/ref regression tests on both platforms. |
| Broaden component behavior coverage | Existing tests cover representative behavior, not every component or assistive technology. | Add focused tests for uncovered behavior identified by issues; retain generated example type-checking as an API check, not a behavior substitute. |
| Validate package artifacts in CI | Local `npm pack --dry-run` succeeds for all publishable packages; CI currently builds/tests/lints but does not pack. | Add a CI artifact-content check that confirms exports, declarations, CSS, and the optional Expo entry are present before release. |
| Maintain responsive patterns | Responsive layout is consumer/composition-specific; not every component should impose breakpoints. | Document opt-in responsive behaviors and test demos at narrow widths without adding arbitrary internal breakpoints to basic controls. |

## Release approach

Changesets describe the React/React Native component enhancements as a minor release and the core/token fixes as patches. Do not publish directly from a local workspace. The standard stable Changesets version PR and trusted-publishing workflow remain the release path.
