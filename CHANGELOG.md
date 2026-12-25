# Changelog

## 1.41.0

- Theme settings, both opt-in: `theme.radii` rounds the parts by kind of box and `theme.typography.textFont` is the font of all text a part draws. A theme with neither gives the same output as before. Corners apply to `AttentionCard`, `ConfirmDialog` and its buttons, and the `EmptyListState` button. `UiTheme` carries both as optional fields.
- `StatusCircle`: opt-in `fill` and `shape="square"`. Story `StatusCircleFill.showcase.tsx`.
- `UiText`, `cornerStyle` and `textFontStyle` are exported, so the other packages share one copy. `UiTheme` accepts the resolved theme of theme-web 1.8.0 and app themes with a corner scale of their own.

## 1.40.0

- ScoreRing: a score as a whole percent inside a full ring (default 96 px, 8 px track), a dash with no score.

## 1.39.0

- StatusDot: opt-in look StatusDotLook.Tight, no 24 px floor and a 16.9 px line.

## 1.36.0

- NEW-APPLICANT-1 "New applicant page" package slice: TestTracker (test session applicant steps as list or strip, preview and controls slots, state named in words), TestStepState, TestTrackerLayout, summarizeSteps. New part.

## 1.33.0

- CASE-REDESIGN-1 D-CR1-2 "Shared risk breakdown" + D-CR1-8 "Risk total row": RiskBreakdown (score, 4-band meter, factors folded by tag and group strongest first with show-all, factor count in the heading, no total row, weights as percent), RiskBandMeter, RiskGroupRow, groupRiskFactors/formatWeight helpers. New parts.
## 1.31.0

- MODC-1 D-850 "console parts to packages": ScoreBar + scorePercentOf (0..1 bar with threshold marker, colours as props), StatusCircle (decorative glyph ring). New parts.

## 1.30.0

- StatusTile: `muted` greys a tile for a check that cannot run (dashed border, page background, secondary text), still pressable; showcase shows it.

## 1.29.0

- `SkeletonLines({ lines, ... })`: a busy stack of caller-sized shimmer bars so a loading tile keeps its content's height.
- `StatusTile({ title, icon?, status?, lines, accentColor?, onPress?, accessibilityLabel, accessibilityHint, testID? })`: status tile with hover, press and focus motion (lift, shadow, border tone, <= 200 ms, reduced motion respected); `tileMotionStyle` exported.

## 1.28.0

- `CheckPipeline` `phoneColumns?`: below the breakpoint the checks become a tile grid of that many columns (default 1 = one row per check). `statusUnderTitleEnabled?` puts each status pill under the check name. `CheckStatus` gains `statusUnderTitleEnabled?`; `pipelineItemVariant(width, breakpoint, phoneColumns)` exported.

## 1.27.0

- `CheckStatus({ title, detail?, status?, variant: tile|row, onPress?, accessibilityLabel, accessibilityHint, testID? })`: one check as a tile or a row; the status pill is a slot; pressable when `onPress` is set (44 px min height).
- `CheckPipeline({ items, breakpoint?, ... })`: checks as equal tiles in one row at or above `breakpoint` (default 768), one row per check below; `pipelineVariant(width, breakpoint)` exported.
- `ThresholdMeter({ value, threshold, max?, lowerPasses?, label, valueText, accessibilityHint, testID? })`: score fill against a threshold mark, success or error tone from the theme; role meter. `meterPercent`, `meetsThreshold` exported.
- `AttentionCard({ title, heading?, status?, message, evidence?, action?, testID? })`: the one item that needs a person first, with slots for status, evidence and the next action.

## 1.26.0

- `LocalModelGate` + `useLocalModel(model)` (INV-EXTRACT-1 W9): shows its children once a `@dloizides/text-generation` local model is ready, else the offer, download percent, failure retry or blocked reason; labels, test ids and the card/text/button slots come from the app.

## 1.24.0

- `UiThemeOverride({ map, children })` (INV-EXTRACT-1 W4, D-EXTRACT-2): re-provides the surrounding UI context with its theme passed through `map`; translate and navigate are kept. Generic over the host's theme type. Showcase story `src/showcase/UiThemeOverride.showcase.tsx`.

## 1.23.0

- `ToastHost`: `ToastInput.action` (`{ label, hint?, onPress }`, LINKS-1 "Shared short-link service" Undo after delete) renders a 44x44 button (testID `<toastTestID>-action`, accessibilityLabel = label, hint defaults to label); pressing it runs `onPress` and dismisses the toast. Without `action` the toast is unchanged.
- `createToastBus`: new `show(toast)` emits a full `ToastInput` (e.g. one with an action).
- New type export `ToastActionSpec`.

## 1.20.0

- `ToastHost`: new toast type `warning` (AML-TOAST-1 "Manual screening banner colour follows the result"), filled from `theme.semantic.warning` with an ink at 4.5:1 or better and its own glyph (▲), announced politely like success and info. A theme without a `warning` scale uses the `info` colours, never `error`.
- `createToastBus`: new `warning(text)`.

## 1.19.0

- Error reference (OBS-1 "Every app ships metrics, production-grade logs and alerts with working links", D-OBS-23 option A): `ErrorState` takes `error` and `AsyncSurface` passes its new `error` prop through; when the error carries a `traceId` (`@dloizides/bff-web-client` >= 1.4.0) a row "Error reference: <id>" + Copy (56x48 hit box, Copied / Copy failed for 1.5 s) sits below Retry / Back. Hidden without an id, so existing callers render the same tree.
- `ToastHost`: `ToastInput.traceId` adds the same row under an error toast's text; `toastBus.error(text, error)` reads it from the error.
- New exports `ErrorReferenceRow`, `readTraceId`, `copyText`, `useCopyToClipboard`, `CopyStatus`, `COPY_FEEDBACK_MS`.
- New translation key the host provides: `common.errorReference` ("Error reference:"); reuses `common.copy`, `common.copied`, `common.copyFailed`, `common.copyHint`.

## 1.18.0

- `ToastHost`: the text and a new type glyph (check / ! / i) use an ink at 4.5:1 or better on the toast fill (`resolveOnBrand`; falls back to the 700 step, then the elevated surface with body text); success and error now differ by shape, not tint alone.
- `ToastHost`: the web layer sits at top 72 px so a 64 px app header no longer covers it; new `topInset` prop overrides it.
- `ToastHost`: a theme without a `success` scale uses `primary`, never `error`.

## 1.16.1

- **LiveRunCard step names wrap to two lines instead of truncating** ("Phase A2: resolving offi..."). At wide
  layouts the name column takes a 35% share with a 220px floor; the time no longer wraps onto its own line.
- **Compact step rows stack**: the name with its time right-aligned on the same line, then a full-width bar.
- **Compact summary chips hide while step timings are open**, so the done/open chips no longer show twice.

## 1.16.0

- **New `LiveRunCard`** (JOBS-LAYOUT-1 "Live run card above the table", owner decision D-JOBS-LAYOUT-1): a
  presentational card for one active run - status pill, title, started/elapsed line, current step,
  `ProgressBar` with an app-supplied caption, one chip per step group (done / running / pending / failed),
  and step-time bars scaled to the longest step with the shorter ones behind "+N shorter steps". Below
  `LIVE_RUN_CARD_COMPACT_MAX_PX` (640) it renders compact: finished groups fold into one chip and step
  timings sit behind a toggle. Optional Cancel. Every button and tappable chip is 48px
  (`MIN_TOUCH_TARGET_PX`); colours come from the UiProvider theme; all text comes from the `labels` prop.
- **Pure helpers** `mergeRunSteps` (flat steps to groups in first-seen order, 0s done rows dropped, group
  time summed, worst state wins), `splitShorterSteps`, `defaultGroupId`, `summariseDoneGroups`,
  `barFraction`, `progressPercent`, `runToneColor`.

## 1.15.2

- **ErrorState buttons take the kit hit-target floor from `@dloizides/a11y`** (`MIN_TOUCH_TARGET_PX`,
  48px) instead of a local 44px constant, matching `ui-buttons`. `@dloizides/a11y` is now a dependency
  (JOBS-LIVE-1 "Live job updates").

## 1.15.1

- **ErrorState retry and secondary buttons now have a 44px minimum height** (`MIN_TOUCH_TARGET`),
  content centred. Padding alone rendered them 34px tall, below the mobile-first hit-box standard
  (JOBS-LIVE-1 "Live job updates").

## 1.15.0

- **New `ProgressBar`** (promoted from aml-v2 `JobProgressBar`, RUPEP-5 "Upload a RuPEP file from the
  Jobs tab"): determinate fill clamped to 0-100 (`clampPercent`, also exported) with an optional
  right-aligned caption, or an indeterminate scanning bar. `role="progressbar"` with
  `aria-valuemin/max/now/text` (`aria-valuenow` omitted and `aria-busy` set when indeterminate).
  Colours default to the UiProvider theme (`palette.primary.500`, `colors.border`,
  `colors.textSecondary`) and accept overrides. Default testID `progress-bar`, fill `<testID>-fill`.

## 1.14.0

- **`ToastHost` portals to `document.body` on web (`position: fixed`, `Z_INDEX.toast`).** In-tree,
  the layer sat inside RN-web Views that each carry `position: relative; z-index: 0`, so its 10100
  was trapped and an open `ConfirmDialog` / RN `Modal` (9999, body-level) painted over the toast
  (measured on ui.dloizides.com/feedback: `elementFromPoint` at the toast centre returned the
  dialog). Same mechanism as `ui-forms` `menuPortal` and `ui-tables` `SizeDropdown`. Native is
  unchanged (in-tree). `react-dom` is now an optional peer dependency.

## 1.13.0

Overlay stacking now comes from the shared `@dloizides/design-tokens` `Z_INDEX` scale
(added as a dependency, `^1.13.0`) instead of local literals.

- **`ToastHost` layer: 9999 -> `Z_INDEX.toast` (10100).** A toast now paints above an open
  portalled menu (`Z_INDEX.popover`, 10000) and above an RN-web `Modal` (9999). At 9999 an open
  dropdown covered the toast. Pinned by a `ToastHost.test.tsx` case that reads the computed
  `z-index` of the toast layer.
- **`WarmingOverlay`: literal 100000 -> `Z_INDEX.blocking`.** Same value, so nothing changes visually.

## 1.12.0

Opt-in additions to `ErrorState` for full-screen error surfaces (an import-error or
load-error screen that needs a heading, an icon and a way out other than retry). Every
prop is optional: a caller passing none of them renders the same element tree as 1.11.0,
pinned by `ErrorState.test.tsx` baseline snapshots recorded before the change.

- **Add `title?: string`** — rendered above the message with `accessibilityRole="header"`
  (`role="heading"` on web), testID `${testID}-title`. When a title is present the message
  uses `theme.colors.textSecondary` instead of the error colour.
- **Add `icon?: React.ReactNode`** — rendered inside a circular well tinted with
  `theme.semantic.error['500']` at low opacity; the well is `aria-hidden`, testID `${testID}-icon`.
- **Add `secondaryAction?: ErrorStateAction`** (`{ label, hint, onPress, testID }`) — an
  outline button (`theme.colors.border`) laid out in a row beside retry.
- **Export type `ErrorStateAction`.** No new colour literals; no new dependencies.

## 1.11.0

Adopts `@dloizides/ui-motion` for `PageSkeleton`: the loader now shows a moving
**shimmer** (a highlight band sweeping across each block) instead of an opacity pulse,
so loading states read as modern/ant-design-like. There is now ONE shimmer
implementation in the kit — the ui-motion `<Skeleton>` primitive — and `PageSkeleton`
owns only the page LAYOUT (how many bars/blocks, their sizes and spacing).

- **Add runtime dependency `@dloizides/ui-motion` (`^1.0.1`).**
- **`PageSkeleton` internals reimplemented on ui-motion `<Skeleton>`.** Each placeholder
  block (header bar, list-row avatar + text lines, card) is now a `<Skeleton>` with the
  same `width`/`height`/`borderRadius`/base colour it had before. The bespoke
  `Animated.loop` opacity pulse (and its `Animated`/`Easing`/`Platform` imports) is gone.
- **Reduced-motion is now handled by `<Skeleton>`** (via `@dloizides/rn-web-hooks`
  `useReducedMotion`): the sweep is suppressed and a static block is shown.
- **Public API unchanged.** `PageSkeletonProps` (`rows`, `showHeader`, `variant`), the
  rendered layout, and the `page-skeleton` testID are identical to 1.9.0. Only the
  internal animated primitive was swapped.
- `ToastHost` (fade+slide) is intentionally left as-is — it remains the reference
  enter/exit pattern.

## 1.7.0

Closes the API gap that kept `kefi-web`, `erevna-web` and `katalogos-web` on their
local `ErrorBoundary` copies. Those three vary the boundary **by error class** — a
stale-chunk failure after a deploy needs different wording, no retry button, and no
stack dump — which 1.6.0's static `labels` / boolean `showDetails` could not express.
Every addition is opt-in; the pre-1.7.0 test suite passes unmodified.

**The kit still does not know what a "chunk" is.** Apps inject the classification;
the boundary only learns *whether retry is meaningful* and *what to say*.

- **Add `retryable?: (error) => boolean`.** When it returns `false` the retry action is
  not rendered at all. Offering a button that re-renders straight back into the same
  missing chunk is worse than offering nothing. Default: every error is retryable
  (1.6.0 behaviour).
- **Add `labelsFor?: (error) => Partial<ErrorBoundaryLabels>`,** merged OVER the static
  `labels`. Lets an app say "Update available" for a stale chunk without the kit knowing
  why — it sees only the resulting strings.
- **Widen `showDetails` to `boolean | ((error) => boolean)`.** A predicate can suppress
  the dev-only block per error class (a hashed filename is noise, not signal). **A plain
  boolean behaves exactly as before.**
- **Add `onMount?: () => void`,** called from `componentDidMount` ONLY when the mount was
  clean. The three apps release their one-shot reload guard here: a clean mount proves the
  current chunks loaded, so a FUTURE deploy may auto-recover again. Deliberately not called
  on an errored mount — that would re-arm the guard during the very failure it bounds.
- **Add `reloadIsPrimary?: boolean`** (default `false`). Gives Reload the filled emphasis
  and the first position instead of Try Again.

  **Why a flag rather than an unconditional swap:** `agora-web` and `zygos-web` both pass
  `onReload`, so simply inverting the priority would have silently restyled and reordered
  their error screens too. They have no chunk-recovery path, so retry is still the right
  primary there. The default preserves their rendering exactly; the three chunk-aware apps
  opt in.

**Notably, `DEFAULT_ERROR_BOUNDARY_LABELS` gains no `updateTitle`/`updateMessage`.** Those
are domain vocabulary — "an update is available" is a fact about the app's deploy model, not
about error boundaries. `labelsFor` supplies them as ordinary `title`/`message` overrides,
which keeps the kit's label bag domain-free.

### Fixed

- **`AppErrorBoundary.test.tsx` had never actually run.** `jest.setup.ts` imports
  `@testing-library/jest-dom`, which registers matchers at runtime, but `tsconfig.test.json`
  listed no `types`, so ts-jest failed every `toBeInTheDocument()` with TS2339 and aborted the
  whole suite at compile time. It was the only suite using those matchers, so `npm test`
  reported a red SUITE while the other five stayed green and the true test count read 34.
  Adding `"types": ["jest", "node", "@testing-library/jest-dom"]` brings its 14 assertions
  online for the first time — unmodified, and passing against the 1.7.0 source.

## 1.6.0

Two fleet-wide duplicates extracted (W1.2 + W1.3). Both are purely additive — every
existing export is unchanged.

- **Add `createToastBus()` — the shared toast EMIT half (W1.2).** Promoted from the three
  hand-rolled ~25-line twins in `aml-v2` (`components/toast.ts` — `emitToast`/`subscribeToasts`),
  `agora-web` and `zygos-web` (`lib/toastBus.ts` — `toastSuccess`/`toastError`). The returned
  bus is a superset: `subscribe` (the `<ToastHost>` port), `emit(text, type?)`, and the
  `success`/`error`/`info` shorthands.

  **Deliberately framework-agnostic — no React import, no hook, no provider.** Call sites are
  React Query mutation `onSuccess`/`onError` callbacks with no component context in scope, so a
  hook-based API would break every one of them. It carries no styling: `<ToastHost>` themes each
  toast from `UiProvider`. Text passed in is already localized by the caller.

  New exports: `createToastBus`, `ToastBus`, `ToastPush`.

- **Add `<AppErrorBoundary>` — the shared top-level error boundary (W1.3).** Promoted from the
  SIX app-local copies (`agora-web` + `zygos-web` byte-identical, `kefi-web`, `erevna-web`,
  `katalogos-web`, `ichnos-web`); `aml-v2` had none at all. The axes that actually varied are now
  injected rather than baked in: `onError` (Sentry/logger), `recover` (the apps' chunk-load
  retry), `showDetails` (dev-only error text), `labels` (pre-localized bag), `testIDPrefix`,
  and `fallback` (escape hatch). An optional `onReload` renders the manual **Reload** action
  that kefi/erevna/katalogos shipped alongside **Try Again**.

  Two behaviour fixes come with the extraction:
  - **Themed.** The fallback renders through the shared `<ErrorState>`, so it reads
    `UiProvider` colours — this removes the 40+ hardcoded Bootstrap-4 hex literals
    (`#f8f9fa`, `#212529`, `#6c757d`, `#fff3cd`, `#856404`, `#007bff`, …) three copies carried.
  - **Announced.** The fallback ships `role="alert"` + `accessibilityLiveRegion="assertive"`;
    none of the six announced anything to a screen reader, and agora/zygos rendered only the
    app *name* with no message and no retry.

  New exports: `AppErrorBoundary`, `AppErrorBoundaryProps`, `ErrorFallbackState`,
  `ErrorBoundaryLabels`, `DEFAULT_ERROR_BOUNDARY_LABELS`, plus the `errorBoundary` id in
  `FEEDBACK_TEST_IDS` (default prefix `error-boundary`, preserving the existing
  `error-boundary-retry-button` / `-reload-button` / `-updating` Playwright selectors).

## 1.5.0

- **Accessibility (WCAG 2.1 AA) — `ToastHost` announcements.** Each toast is now a live region so
  a screen reader announces it (WCAG 4.1.3): success/info toasts render as `role="status"` with
  `aria-live="polite"`, error toasts escalate to `role="alert"` with `aria-live="assertive"`
  (`accessibilityLiveRegion` set for native parity). Rendering, timing and testIDs are unchanged —
  additive + backward-compatible.

## 1.3.0

- Add `ToastHost` — the shared, tokenized transient-toast overlay promoted from the
  byte-identical erevna-web / katalogos-web `ToastContainer` twins. Rendering (animated
  fade, positioning, theming) lives here; the emit pipeline stays in the app and is wired
  in via the `subscribe` port (`(push) => unsubscribe`). Colours come from the UiProvider
  theme. New exports: `ToastHost`, `ToastHostProps`, `ToastInput`, `ToastType`, plus the
  `notificationToast` id in `FEEDBACK_TEST_IDS` (default toast testID `notification-toast`,
  preserving existing Playwright selectors).

## 1.2.0

- Broaden the injected theme so the settings-hub kit can consume it: colour scales are now
  addressable at any step (`[step]`), and `palette`/`semantic` accept named scales beyond
  `primary`/`error` (e.g. `secondary`, `accent`, `success`, `warning`, `info`) via index signatures.
  Purely additive — existing `{primary}`/`{error}` themes still satisfy the types. Default value now
  includes the common extra scales so no-provider rendering never reads `undefined`.

## 1.1.0

- Add `colors.surface` to the injected theme (needed by the ui-forms kit; apps already pass it).
- Export neutral aliases `UiProvider` / `useUi` (+ `Ui*` types) for the feedback-specific
  `FeedbackUiProvider` / `useFeedbackUi`. ui-feedback is now the shared UI context for the kit;
  sibling packages (ui-forms, ui-tables, …) consume `useUi` instead of duplicating the provider.

## 1.0.2

- `useFeedbackUi` now falls back to a neutral default theme + identity translate when no
  `FeedbackUiProvider` is mounted (graceful degradation), instead of throwing. Apps still
  mount a provider for the real theme/i18n; isolated tests render without one.

## 1.0.0

Initial release. Extracted the proven duplicated feedback components from erevna-web ↔
katalogos-web (Capability Wave C1, batch 1).

- `FeedbackUiProvider` + `useFeedbackUi` — injectable theme/translate/navigate context.
- `ErrorState`, `EmptyListState`, `LoadingFallback`, `PageSkeleton`, `ConfirmDialog`.
- `FEEDBACK_TEST_IDS`, `MODAL_OVERLAY_COLOR`, `DISABLED_OPACITY` constants.
