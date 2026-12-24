// Context / provider
export {
  FeedbackUiProvider,
  useFeedbackUi,
} from './context/FeedbackUiContext';
export type {
  FeedbackTheme,
  FeedbackThemeColors,
  FeedbackThemePalette,
  FeedbackThemeSemantic,
  FeedbackThemeSemanticText,
  FeedbackColorScale,
  FeedbackTranslate,
  FeedbackNavigate,
  FeedbackUiValue,
  FeedbackUiProviderProps,
} from './context/FeedbackUiContext';

// Neutral aliases — ui-feedback is the shared UI context for the whole kit.
// Sibling kit packages (ui-forms, ui-tables, …) and apps can use these names
// instead of the feedback-specific ones; they reference the same context.
export {
  FeedbackUiProvider as UiProvider,
  useFeedbackUi as useUi,
} from './context/FeedbackUiContext';
export type {
  FeedbackTheme as UiTheme,
  FeedbackThemeColors as UiThemeColors,
  FeedbackThemePalette as UiThemePalette,
  FeedbackThemeSemantic as UiThemeSemantic,
  FeedbackThemeSemanticText as UiThemeSemanticText,
  FeedbackColorScale as UiColorScale,
  FeedbackTranslate as UiTranslate,
  FeedbackNavigate as UiNavigate,
  FeedbackUiValue as UiValue,
  FeedbackUiProviderProps as UiProviderProps,
} from './context/FeedbackUiContext';

export { Text as UiText } from './theme/Text';
export { cornerStyle, textFontStyle } from './theme/themeLook';
export type { CornerRole, ThemeCorners, ThemeTypography } from './theme/themeLook';
export { UiThemeOverride } from './UiThemeOverride';
export type { UiThemeOverrideProps } from './UiThemeOverride';

// Shared constants
export { MODAL_OVERLAY_COLOR, DISABLED_OPACITY, FEEDBACK_TEST_IDS } from './constants';

// Components
export { ErrorState } from './ErrorState/ErrorState';
export type { ErrorStateAction, ErrorStateProps } from './ErrorState/ErrorState';

export { ErrorNotice } from './ErrorNotice/ErrorNotice';
export type { ErrorNoticeProps } from './ErrorNotice/ErrorNotice';

export { EmptyListState } from './EmptyListState/EmptyListState';
export type { EmptyListStateProps } from './EmptyListState/EmptyListState';

export { LoadingFallback } from './LoadingFallback/LoadingFallback';
export type { LoadingFallbackProps } from './LoadingFallback/LoadingFallback';

export { PageSkeleton } from './PageSkeleton/PageSkeleton';
export type { PageSkeletonProps } from './PageSkeleton/PageSkeleton';

export { SkeletonLines } from './SkeletonLines/SkeletonLines';
export type { SkeletonLine, SkeletonLinesProps } from './SkeletonLines/SkeletonLines';

// Loading / error / loaded, resolved once over ErrorState + PageSkeleton. Error beats
// loading — see the component docblock; the ordering is pinned by a test.
export { AsyncSurface } from './AsyncSurface/AsyncSurface';
export type { AsyncSurfaceProps } from './AsyncSurface/AsyncSurface';

export { ConfirmDialog } from './ConfirmDialog/ConfirmDialog';
export type { ConfirmDialogProps } from './ConfirmDialog/ConfirmDialog';

export { ToastHost } from './ToastHost/ToastHost';
export type { ToastHostProps, ToastInput, ToastType } from './ToastHost/ToastHost';
export type { ToastActionSpec } from './ToastHost/ToastAction';

// Cold-start "warming up…" overlay (Move 3a)
export { WarmingOverlay } from './Warming/WarmingOverlay';
export type { WarmingOverlayProps, WarmingOverlayLabels } from './Warming/WarmingOverlay';
export {
  notifyWarming,
  settleWarming,
  subscribeWarming,
  getWarmingSnapshot,
  WARMING_QUIET_PERIOD_MS,
} from './Warming/warmingStore';
export type { WarmingInfo, WarmingSnapshot } from './Warming/warmingStore';

// Framework-agnostic toast emit bus (W1.2). Pairs with <ToastHost>: a bus's
// `subscribe` IS the host's `subscribe` port. No React — safe to call from a
// mutation callback with no provider in scope.
export { createToastBus } from './toastBus/createToastBus';
export type { ToastBus, ToastPush } from './toastBus/createToastBus';

// Shared top-level error boundary (W1.3). Themes through UiProvider via <ErrorState>.
export { AppErrorBoundary } from './AppErrorBoundary/AppErrorBoundary';
export type { AppErrorBoundaryProps, ErrorFallbackState } from './AppErrorBoundary/AppErrorBoundary';
export { DEFAULT_ERROR_BOUNDARY_LABELS } from './AppErrorBoundary/labels';
export type { ErrorBoundaryLabels } from './AppErrorBoundary/labels';

export {
  ErrorReferenceRow,
  readTraceId,
  copyText,
  CopyStatus,
  useCopyToClipboard,
  COPY_FEEDBACK_MS,
} from './ErrorReference';
export type { ErrorReferenceRowProps, CopyToClipboard } from './ErrorReference';

export { ProgressBar } from './ProgressBar/ProgressBar';
export type { ProgressBarProps } from './ProgressBar/ProgressBar';
export { clampPercent } from './ProgressBar/clampPercent';

export * from './LiveRunCard';

export * from './LocalModelGate';

export * from './CheckStatus';
export * from './ThresholdMeter';
export * from './AttentionCard';
export * from './StatusTile';
export { ScoreBar, scorePercentOf } from './ScoreBar/ScoreBar';
export type { ScoreBarColors, ScoreBarLook, ScoreBarProps } from './ScoreBar/ScoreBar';
export { ScoreRing, scoreRingTextOf } from './ScoreRing/ScoreRing';
export type { ScoreRingColors, ScoreRingProps } from './ScoreRing/ScoreRing';
export { StatusCircle } from './StatusCircle/StatusCircle';
export type { StatusCircleProps } from './StatusCircle/StatusCircle';
export * from './RiskBreakdown';
export { LiveIndicator } from './LiveState/LiveIndicator';
export type { LiveIndicatorPillProps, LiveIndicatorPlainProps, LiveIndicatorProps } from './LiveState/LiveIndicator';
export { LiveIndicatorVariant } from './LiveState/LiveIndicatorVariant';
export { StatusDot } from './LiveState/StatusDot';
export type { StatusDotProps } from './LiveState/StatusDot';
export { StatusDotLook } from './LiveState/StatusDotLook';
export { UpdatesPill } from './LiveState/UpdatesPill';
export type { UpdatesPillProps } from './LiveState/UpdatesPill';
export { ChangeHighlight } from './LiveState/ChangeHighlight';
export type { ChangeHighlightProps } from './LiveState/ChangeHighlight';
export { LiveStateShowcase } from './showcase/LiveState.showcase';
export type { LiveStateShowcaseProps } from './showcase/LiveState.showcase';
export * from './TestTracker';
export { TestTrackerShowcase } from './showcase/TestTracker.showcase';
export type { TestTrackerShowcaseProps } from './showcase/TestTracker.showcase';
