import React from 'react';

import { StyleSheet, View } from 'react-native';

const PERCENT = 100;
const BAR_HEIGHT = 6;
const MARK_HEIGHT = 14;
const MARK_WIDTH = 2;

const styles = StyleSheet.create({
  edged: { borderWidth: 1, overflow: 'hidden' },
  fill: { height: '100%' },
  mark: { height: MARK_HEIGHT, position: 'absolute', width: MARK_WIDTH },
  track: { overflow: 'visible', width: '100%' },
});

export interface ScoreBarColors {
  fill: string;
  track: string;
  mark: string;
  /** Opt-in 1 px edge around the track; set, the track clips its fill to the rounded edge. */
  edge?: string;
}

/** Opt-in size of a ScoreBar; an omitted field keeps the 6 px pill. */
export interface ScoreBarLook {
  height?: number;
  radius?: number;
}

export interface ScoreBarProps {
  value: number;
  threshold: number | null;
  colors: ScoreBarColors;
  label: string;
  hint: string;
  testID: string;
  look?: ScoreBarLook;
}

/** A 0..1 score as a clamped percentage width. */
export function scorePercentOf(value: number): `${number}%` {
  const clamped = Math.min(PERCENT, Math.max(0, value * PERCENT));
  return `${clamped}%`;
}

/** A 0..1 score as a slim filled bar with an optional threshold marker (`${testID}-threshold`); no text, the label carries it. */
export const ScoreBar = ({ value, threshold, colors, label, hint, testID, look }: ScoreBarProps): React.ReactElement => {
  const height = look?.height ?? BAR_HEIGHT;
  const radius = look?.radius ?? BAR_HEIGHT / 2;
  const edge = colors.edge === undefined ? undefined : [styles.edged, { borderColor: colors.edge }];
  return (
    <View accessibilityHint={hint} accessibilityLabel={label} accessibilityRole="progressbar" style={[styles.track, { backgroundColor: colors.track, borderRadius: radius, height }, edge]} testID={testID}>
      <View style={[styles.fill, { backgroundColor: colors.fill, borderRadius: radius, width: scorePercentOf(value) }]} />
      {threshold === null ? null : <View style={[styles.mark, { backgroundColor: colors.mark, left: scorePercentOf(threshold), top: (height - MARK_HEIGHT) / 2 }]} testID={`${testID}-threshold`} />}
    </View>
  );
};
