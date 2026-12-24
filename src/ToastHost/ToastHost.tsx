/**
 * ToastHost — the shared, tokenized transient-toast overlay promoted from the
 * byte-identical erevna-web / katalogos-web `ToastContainer` twins.
 *
 * The RENDERING (animated fade-in/out, positioning, theming) lives here; the
 * EMIT pipeline stays in the app (its event bus / `@dloizides/bff-web-client`
 * toast emitter). The app wires the two together via the `subscribe` port: a
 * function that registers a push callback and returns an unsubscribe. Colours
 * come from the UiProvider theme (`useUi`) — nothing hardcoded.
 *
 * STACKING (web): react-native-web gives every `View` `position: relative; z-index: 0`, so an
 * in-tree absolute layer's `Z_INDEX.toast` is trapped inside its ancestors' stacking contexts and a
 * body-level RN `Modal` / ConfirmDialog (`Z_INDEX.modal`) paints over it. On web the layer is
 * therefore portalled to `document.body` with `position: fixed`, the same mechanism as
 * `@dloizides/ui-forms` `menuPortal` and `@dloizides/ui-tables` `SizeDropdown`. Native stays in-tree.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { Animated, Platform, StyleSheet, View, type ViewStyle } from 'react-native';
import { createPortal } from 'react-dom';

import { Z_INDEX } from '@dloizides/design-tokens';

import { Text } from '../theme/Text';
import { useFeedbackUi } from '../context/FeedbackUiContext';
import { FEEDBACK_TEST_IDS } from '../constants';
import { ErrorReferenceRow } from '../ErrorReference/ErrorReferenceRow';
import { ToastAction, type ToastActionSpec } from './ToastAction';
import { resolveToastTone, toastTop, type ToastTone } from './toastTone';

const IS_WEB = Platform.OS === 'web';

// RN's ViewStyle union omits 'fixed', but react-native-web honours it at runtime.
// eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- web-only position value
const WEB_FIXED_LAYER: ViewStyle = { position: 'fixed' as unknown as ViewStyle['position'] };

// --- Defaults (ported from the twins) ---------------------------------------
const DEFAULT_DURATION_MS = 3000;
const DEFAULT_FADE_MS = 200;
const DEFAULT_MAX_LENGTH = 500;

const TOAST_HORIZONTAL_MARGIN = 10;
const TOAST_INITIAL_TRANSLATE_Y = -6;
const TOAST_MAX_WIDTH = 600;
const TOAST_PADDING_HORIZONTAL = 16;
const TOAST_PADDING_VERTICAL = 10;
const TOAST_BORDER_RADIUS = 8;
const TOAST_MARGIN_VERTICAL = 6;
const TOAST_GLYPH_SIZE = 20;
const TOAST_GLYPH_FONT_SIZE = 12;
const TOAST_GLYPH_LINE_HEIGHT = 18;
const TOAST_GLYPH_GAP = 10;
const TOAST_GLYPH_BORDER = 1.5;

// Character-range bounds for the display sanitizer.
const C0_CONTROL_END = 0x1f;
const C1_CONTROL_START = 0x7f;
const C1_CONTROL_END = 0x9f;
const ZERO_WIDTH_START = 0x200b;
const ZERO_WIDTH_END = 0x200f;
const BYTE_ORDER_MARK = 0xfeff;

export type ToastType = 'success' | 'info' | 'error' | 'warning';

/** What the app pushes through the `subscribe` port. */
export interface ToastInput {
  text: string;
  type?: ToastType;
  /** Trace id of the failed request; an error toast shows it as "Error reference" + Copy. */
  traceId?: string;
  action?: ToastActionSpec;
}

interface ToastMessage extends ToastInput {
  id: string;
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: TOAST_HORIZONTAL_MARGIN,
    right: TOAST_HORIZONTAL_MARGIN,
    alignItems: 'center',
    zIndex: Z_INDEX.toast,
    pointerEvents: 'box-none',
  },
  toast: {
    paddingHorizontal: TOAST_PADDING_HORIZONTAL,
    paddingVertical: TOAST_PADDING_VERTICAL,
    borderRadius: TOAST_BORDER_RADIUS,
    marginVertical: TOAST_MARGIN_VERTICAL,
    minWidth: '40%',
    maxWidth: TOAST_MAX_WIDTH,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.2)',
    elevation: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: TOAST_GLYPH_GAP,
    borderWidth: 1,
  },
  glyph: {
    width: TOAST_GLYPH_SIZE,
    height: TOAST_GLYPH_SIZE,
    borderRadius: TOAST_GLYPH_SIZE / 2,
    borderWidth: TOAST_GLYPH_BORDER,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyphText: {
    fontSize: TOAST_GLYPH_FONT_SIZE,
    lineHeight: TOAST_GLYPH_LINE_HEIGHT,
    fontWeight: '700',
  },
  body: { flexShrink: 1 },
  text: { flexShrink: 1 },
});

/** Truncate + strip control / zero-width characters before display. */
function sanitizeToastText(input: string, maxLength: number): string {
  let stripped = '';
  for (const ch of input) {
    const code = ch.codePointAt(0) ?? 0;
    const isControl = code <= C0_CONTROL_END || (code >= C1_CONTROL_START && code <= C1_CONTROL_END);
    const isHidden = (code >= ZERO_WIDTH_START && code <= ZERO_WIDTH_END) || code === BYTE_ORDER_MARK;
    if (!isControl && !isHidden) stripped += ch;
  }
  return stripped.length > maxLength ? stripped.slice(0, maxLength) : stripped;
}

interface ToastItemProps {
  message: ToastMessage;
  onDone: (id: string) => void;
  tone: ToastTone;
  durationMs: number;
  fadeMs: number;
  testID: string;
}

const ToastItem = ({ message, onDone, tone, durationMs, fadeMs, testID }: ToastItemProps): React.ReactElement => {
  const opacityRef = useRef(new Animated.Value(0));
  const translateYRef = useRef(new Animated.Value(TOAST_INITIAL_TRANSLATE_Y));
  const opacity = opacityRef.current;
  const translateY = translateYRef.current;

  const handleDone = useCallback((): void => {
    onDone(message.id);
  }, [message.id, onDone]);

  useEffect(() => {
    const useNative = Platform.OS !== 'web';
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: fadeMs, useNativeDriver: useNative }),
      Animated.timing(translateY, { toValue: 0, duration: fadeMs, useNativeDriver: useNative }),
    ]).start();

    const hideTimer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 0, duration: fadeMs, useNativeDriver: useNative }),
        Animated.timing(translateY, { toValue: TOAST_INITIAL_TRANSLATE_Y, duration: fadeMs, useNativeDriver: useNative }),
      ]).start(handleDone);
    }, durationMs);

    return () => clearTimeout(hideTimer);
  }, [handleDone, opacity, translateY, durationMs, fadeMs]);

  // An error toast is a `role="alert"` (assertive insert); success/info are `status` — both
  // sit inside the host's live region so a screen reader announces the message. On native the
  // per-item live region escalates errors to `assertive`.
  const isError = message.type === 'error';

  return (
    <Animated.View
      accessibilityLiveRegion={isError ? 'assertive' : 'polite'}
      role={isError ? 'alert' : 'status'}
      style={[styles.toast, { backgroundColor: tone.fill, borderColor: tone.border, transform: [{ translateY }], opacity }]}
      testID={testID}
    >
      <View aria-hidden importantForAccessibility="no-hide-descendants" style={[styles.glyph, { borderColor: tone.ink }]}>
        <Text style={[styles.glyphText, { color: tone.ink }]}>{tone.glyph}</Text>
      </View>
      <View style={styles.body}>
        <Text style={[styles.text, { color: tone.ink }]}>{message.text}</Text>
        <ErrorReferenceRow actionColor={tone.ink} color={tone.ink} testID={`${testID}-reference`} traceId={message.traceId} />
      </View>
      {message.action ? <ToastAction action={message.action} color={tone.ink} testID={`${testID}-action`} onDismiss={handleDone} /> : null}
    </Animated.View>
  );
};

export interface ToastHostProps {
  /**
   * Register a push callback; return an unsubscribe. The app adapts its own
   * event bus (e.g. `@dloizides/bff-web-client`'s toast emitter) to this port.
   */
  subscribe: (push: (toast: ToastInput) => void) => () => void;
  /** How long each toast stays before fading (ms). Default 3000. */
  durationMs?: number;
  /** Fade in/out animation duration (ms). Default 200. */
  fadeMs?: number;
  /** Max message length before truncation. Default 500. */
  maxLength?: number;
  /** testID for each toast (defaults to `notification-toast`). */
  toastTestID?: string;
  /** Top offset of the toast layer (px). Default: 72 on web (below a 64 px header), 40 on native. */
  topInset?: number;
}

let toastSeq = 0;
function nextId(): string {
  toastSeq += 1;
  return `${String(Date.now())}-${String(toastSeq)}`;
}

export const ToastHost = ({
  subscribe,
  durationMs = DEFAULT_DURATION_MS,
  fadeMs = DEFAULT_FADE_MS,
  maxLength = DEFAULT_MAX_LENGTH,
  toastTestID = FEEDBACK_TEST_IDS.notificationToast,
  topInset,
}: ToastHostProps): React.ReactElement | null => {
  const [messages, setMessages] = useState<ToastMessage[]>([]);
  const { theme } = useFeedbackUi();

  const tones = useMemo(
    () => ({
      success: resolveToastTone(theme, 'success'),
      error: resolveToastTone(theme, 'error'),
      info: resolveToastTone(theme, 'info'),
      warning: resolveToastTone(theme, 'warning'),
    }),
    [theme],
  );

  const push = useCallback(
    (toast: ToastInput): void => {
      setMessages((s) => [...s, { id: nextId(), type: toast.type, text: sanitizeToastText(toast.text, maxLength), traceId: toast.traceId, action: toast.action }]);
    },
    [maxLength],
  );

  const remove = useCallback((id: string): void => {
    setMessages((s) => s.filter((x) => x.id !== id));
  }, []);

  useEffect(() => subscribe(push), [subscribe, push]);

  if (messages.length === 0) return null;

  const canPortal = IS_WEB && typeof document !== 'undefined';
  const layer = (
    <View style={[styles.container, { top: toastTop(IS_WEB, topInset) }, canPortal ? WEB_FIXED_LAYER : null]}>
      {messages.map((m) => (
        <ToastItem
          key={m.id}
          durationMs={durationMs}
          fadeMs={fadeMs}
          message={m}
          testID={toastTestID}
          tone={tones[m.type ?? 'info']}
          onDone={remove}
        />
      ))}
    </View>
  );

  return canPortal ? createPortal(layer, document.body) : layer;
};

export default ToastHost;
