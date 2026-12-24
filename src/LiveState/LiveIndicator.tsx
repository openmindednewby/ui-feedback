import React from 'react';

import { StyleSheet, View } from 'react-native';
import type { TextStyle, ViewStyle } from 'react-native';

import { Text } from '../theme/Text';
import { LiveIndicatorVariant } from './LiveIndicatorVariant';

const DOT = 8;
const PILL_TEXT = 12;
const PILL_PAD_H = 8;

const styles = StyleSheet.create({
  dot: { borderRadius: DOT / 2, height: DOT, width: DOT },
  label: { fontSize: 13, fontWeight: '600' },
  pillLabel: { fontSize: PILL_TEXT },
  pillRow: { paddingHorizontal: PILL_PAD_H },
  row: { alignItems: 'center', flexDirection: 'row', gap: 6, minHeight: 24 },
});

interface LiveIndicatorBaseProps {
  isLive: boolean;
  liveLabel: string;
  offlineLabel: string;
  liveColor: string;
  offlineColor: string;
  testID?: string;
}

export interface LiveIndicatorPlainProps extends LiveIndicatorBaseProps {
  variant?: LiveIndicatorVariant.Plain;
}

export interface LiveIndicatorPillProps extends LiveIndicatorBaseProps {
  variant: LiveIndicatorVariant.Pill;
  pillRadius: string;
  pillBackground?: string;
}

export type LiveIndicatorProps = LiveIndicatorPlainProps | LiveIndicatorPillProps;

const toRadius = (value: string): number | string => {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : value;
};

const pillRowStyle = (props: LiveIndicatorPillProps): ViewStyle => ({
  ...styles.pillRow,
  backgroundColor: props.pillBackground,
  borderRadius: toRadius(props.pillRadius) as number,
});

const lookStyles = (props: LiveIndicatorProps): { row?: ViewStyle; label?: TextStyle } =>
  props.variant === LiveIndicatorVariant.Pill ? { row: pillRowStyle(props), label: styles.pillLabel } : {};

/** An always-on connection mark: a dot and a word, coloured by whether the live channel is open. */
export const LiveIndicator = (props: LiveIndicatorProps): React.ReactElement => {
  const { isLive, liveLabel, offlineLabel, liveColor, offlineColor, testID } = props;
  const color = isLive ? liveColor : offlineColor;
  const look = lookStyles(props);
  return (
    <View {...{ dataSet: { live: isLive ? 'on' : 'off' } }} accessibilityLiveRegion="polite" style={[styles.row, look.row]} testID={testID}>
      <View style={[styles.dot, { backgroundColor: color }]} testID={testID === undefined ? undefined : `${testID}-dot`} />
      <Text style={[styles.label, look.label, { color }]} testID={testID === undefined ? undefined : `${testID}-label`}>{isLive ? liveLabel : offlineLabel}</Text>
    </View>
  );
};
