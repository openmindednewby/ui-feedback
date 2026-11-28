import React from 'react';

import { StyleSheet, View } from 'react-native';

const PERCENT = 100;
const BAR_HEIGHT = 6;
const MARK_HEIGHT = 14;
const MARK_WIDTH = 2;

const styles = StyleSheet.create({
  fill: { borderRadius: BAR_HEIGHT / 2, height: BAR_HEIGHT },
  mark: { height: MARK_HEIGHT, position: 'absolute', top: (BAR_HEIGHT - MARK_HEIGHT) / 2, width: MARK_WIDTH },
  track: { borderRadius: BAR_HEIGHT / 2, height: BAR_HEIGHT, overflow: 'visible', width: '100%' },
});

export interface ScoreBarColors {
  fill: string;
  track: string;
  mark: string;
}

export interface ScoreBarProps {
  value: number;
  threshold: number | null;
  colors: ScoreBarColors;
  label: string;
  hint: string;
  testID: string;
}

/** A 0..1 score as a clamped percentage width. */
export function scorePercentOf(value: number): `${number}%` {
  const clamped = Math.min(PERCENT, Math.max(0, value * PERCENT));
  return `${clamped}%`;
}

/** A 0..1 score as a slim filled bar with an optional threshold marker (`${testID}-threshold`); no text, the label carries it. */
export const ScoreBar = ({ value, threshold, colors, label, hint, testID }: ScoreBarProps): React.ReactElement => (
  <View accessibilityHint={hint} accessibilityLabel={label} accessibilityRole="progressbar" style={[styles.track, { backgroundColor: colors.track }]} testID={testID}>
    <View style={[styles.fill, { backgroundColor: colors.fill, width: scorePercentOf(value) }]} />
    {threshold === null ? null : <View style={[styles.mark, { backgroundColor: colors.mark, left: scorePercentOf(threshold) }]} testID={`${testID}-threshold`} />}
  </View>
);
