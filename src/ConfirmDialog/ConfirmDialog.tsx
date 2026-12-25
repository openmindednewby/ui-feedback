/**
 * ConfirmDialog - modal confirm/cancel dialog with optional destructive + loading states.
 */
import React, { useId, useMemo } from 'react';

import {
  ActivityIndicator,
  Modal,
  Platform,
  StyleSheet,
  
  TouchableOpacity,
  View,
} from 'react-native';

import { Text } from '../theme/Text';
import { cornerStyle } from '../theme/themeLook';
import { useFeedbackUi } from '../context/FeedbackUiContext';
import { DISABLED_OPACITY, MIN_TOUCH_TARGET, MODAL_OVERLAY_COLOR, FEEDBACK_TEST_IDS } from '../constants';

import { confirmFill, confirmInk } from './confirmDialogColors';
import { dialogRingColor, useDialogFocusRing } from './dialogFocusRing';

const DIALOG_MAX_WIDTH = 400;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: MODAL_OVERLAY_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  dialog: {
    width: '100%',
    maxWidth: DIALOG_MAX_WIDTH,
    borderRadius: 12,
    padding: 20,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.25)',
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  message: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
    minWidth: 80,
    minHeight: MIN_TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    borderWidth: 1,
  },
  confirmButton: {},
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: DISABLED_OPACITY,
  },
});

export interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmDisabled?: boolean;
  loading?: boolean;
  destructive?: boolean;
}

export const ConfirmDialog = ({
  visible,
  title,
  message,
  onConfirm,
  onCancel,
  confirmLabel,
  cancelLabel,
  confirmDisabled = false,
  loading = false,
  destructive = false,
}: ConfirmDialogProps): React.ReactElement | null => {
  const { theme, t } = useFeedbackUi();
  const titleId = useId();
  const innerDialogRole = Platform.OS === 'web' ? undefined : 'dialog';
  const cancelRing = useDialogFocusRing(dialogRingColor(theme));
  const confirmRing = useDialogFocusRing(dialogRingColor(theme));

  const colorStyles = useMemo(
    () => ({
      dialog: { backgroundColor: theme.colors.surfaceElevated, ...cornerStyle(theme, 'card') },
      title: { color: theme.colors.text },
      message: { color: theme.colors.textSecondary },
      cancelButton: { borderColor: theme.colors.border, ...cornerStyle(theme, 'control') },
      cancelButtonText: { color: theme.colors.text },
      confirmButton: { backgroundColor: confirmFill(theme, destructive), ...cornerStyle(theme, 'control') },
      confirmButtonText: { color: confirmInk(theme, destructive) },
    }),
    [theme, destructive]
  );

  const resolvedConfirmLabel = confirmLabel ?? t('common.confirm');
  const resolvedCancelLabel = cancelLabel ?? t('common.cancel');

  const isConfirmDisabled = confirmDisabled || loading;

  if (!visible)
    return null;

  return (
    <Modal
      transparent
      aria-labelledby={titleId}
      animationType="fade"
      visible={visible}
      onRequestClose={onCancel}
    >
      <View style={styles.overlay} testID={FEEDBACK_TEST_IDS.confirmDialog}>
        <View
          accessibilityViewIsModal
          aria-label={innerDialogRole === undefined ? undefined : title}
          role={innerDialogRole}
          style={[styles.dialog, colorStyles.dialog]}
        >
          <Text nativeID={titleId} style={[styles.title, colorStyles.title]}>{title}</Text>
          <Text style={[styles.message, colorStyles.message]}>{message}</Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              accessibilityHint={t('common.cancelHint')}
              accessibilityLabel={resolvedCancelLabel}
              accessibilityRole="button"
              style={[
                styles.button,
                styles.cancelButton,
                colorStyles.cancelButton,
                cancelRing.ringStyle,
              ]}
              testID={FEEDBACK_TEST_IDS.cancelConfirmButton}
              onBlur={cancelRing.onBlur}
              onFocus={cancelRing.onFocus}
              onPress={onCancel}
            >
              <Text style={[styles.buttonText, colorStyles.cancelButtonText]}>
                {resolvedCancelLabel}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              accessibilityHint={t('common.confirmHint')}
              accessibilityLabel={resolvedConfirmLabel}
              accessibilityRole="button"
              accessibilityState={{ disabled: isConfirmDisabled }}
              disabled={isConfirmDisabled}
              style={[
                styles.button,
                styles.confirmButton,
                colorStyles.confirmButton,
                isConfirmDisabled && styles.disabledButton,
                confirmRing.ringStyle,
              ]}
              testID={FEEDBACK_TEST_IDS.confirmButton}
              onBlur={confirmRing.onBlur}
              onFocus={confirmRing.onFocus}
              onPress={onConfirm}
            >
              {loading ? (
                <ActivityIndicator
                  color={confirmInk(theme, destructive)}
                  size="small"
                  testID="confirm-loading"
                />
              ) : (
                <Text
                  style={[styles.buttonText, colorStyles.confirmButtonText]}
                >
                  {resolvedConfirmLabel}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ConfirmDialog;
