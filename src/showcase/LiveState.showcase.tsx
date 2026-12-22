import React from 'react';

import { StyleSheet, View } from 'react-native';

import { ChangeHighlight } from '../LiveState/ChangeHighlight';
import { DEFAULT_CSS_VAR_NAMES } from '@dloizides/design-tokens';

import { LiveIndicator } from '../LiveState/LiveIndicator';
import { LiveIndicatorVariant } from '../LiveState/LiveIndicatorVariant';
import { StatusDot } from '../LiveState/StatusDot';
import { StatusDotLook } from '../LiveState/StatusDotLook';
import { UpdatesPill } from '../LiveState/UpdatesPill';

import type { FeedbackTheme } from '../context/FeedbackUiContext';

const styles = StyleSheet.create({ column: { gap: 12 } });

export interface LiveStateShowcaseProps {
  theme: FeedbackTheme;
  pillRadius?: string;
}

/** Showcase story: live marks, quiet status dots, the updates pill and a highlighted row. */
export const LiveStateShowcase = ({ theme, pillRadius = `var(${DEFAULT_CSS_VAR_NAMES.radiusPill})` }: LiveStateShowcaseProps): React.ReactElement => {
  const live = theme.palette.primary['500'];
  const muted = theme.colors.textSecondary;
  const text = theme.colors.text;
  const bad = theme.semantic.error['500'];
  return (
    <View style={styles.column}>
      <LiveIndicator isLive liveColor={live} liveLabel="showcase.live.on" offlineColor={muted} offlineLabel="showcase.live.off" testID="live-on" />
      <LiveIndicator isLive={false} liveColor={live} liveLabel="showcase.live.on" offlineColor={muted} offlineLabel="showcase.live.off" testID="live-off" />
      <LiveIndicator isLive liveColor={live} liveLabel="showcase.live.on" offlineColor={muted} offlineLabel="showcase.live.off" pillBackground={theme.colors.surface} pillRadius={pillRadius} testID="live-pill-on" variant={LiveIndicatorVariant.Pill} />
      <LiveIndicator isLive={false} liveColor={live} liveLabel="showcase.live.on" offlineColor={muted} offlineLabel="showcase.live.off" pillBackground={theme.colors.surface} pillRadius={pillRadius} testID="live-pill-off" variant={LiveIndicatorVariant.Pill} />
      <StatusDot dotColor={muted} label="showcase.status.queued" testID="status-queued" textColor={text} />
      <StatusDot busy dotColor={live} label="showcase.status.running" testID="status-running" textColor={text} />
      <StatusDot dotColor={bad} label="showcase.status.failed" testID="status-failed" textColor={bad} />
      <StatusDot dotColor={live} label="showcase.status.running" look={StatusDotLook.Tight} testID="status-running-tight" textColor={text} />
      <UpdatesPill accessibilityHint="showcase.updates.hint" borderColor={live} dotColor={live} label="showcase.updates.label" testID="updates-pill" textColor={text} onPress={() => undefined} />
      <ChangeHighlight active color={theme.colors.background} testID="row-highlight">
        <StatusDot dotColor={muted} label="showcase.status.done" textColor={text} />
      </ChangeHighlight>
    </View>
  );
};
