import React from 'react';

import { StyleSheet, View } from 'react-native';

import { Text } from '../theme/Text';

const PERCENT = 100;
const RING_SIZE = 96;
const RING_TRACK = 8;
const NO_SCORE = '–';

const styles = StyleSheet.create({
  ring: { alignItems: 'center', justifyContent: 'center' },
  number: { fontSize: 20, fontWeight: '700' },
  caption: { fontSize: 11, textAlign: 'center' },
});

export interface ScoreRingColors {
  track: string;
  ink: string;
  caption: string;
}

export interface ScoreRingProps {
  value: number | null;
  colors: ScoreRingColors;
  label: string;
  testID: string;
  hint?: string;
  caption?: string;
  size?: number;
  track?: number;
}

/** A 0..1 score as a whole percent ("94%"); no score is a dash. */
export function scoreRingTextOf(value: number | null): string {
  if (value === null) return NO_SCORE;
  return `${String(Math.round(Math.min(1, Math.max(0, value)) * PERCENT))}%`;
}

/** A score as a number inside a full ring (default 96 px, 8 px track); the label carries the value for assistive tech. */
export const ScoreRing = ({ value, colors, label, testID, hint, caption, size = RING_SIZE, track = RING_TRACK }: ScoreRingProps): React.ReactElement => (
  <View
    accessibilityHint={hint}
    accessibilityLabel={label}
    accessibilityRole="image"
    style={[styles.ring, { borderColor: colors.track, borderRadius: size / 2, borderWidth: track, height: size, width: size }]}
    testID={testID}
  >
    <Text style={[styles.number, { color: colors.ink }]}>{scoreRingTextOf(value)}</Text>
    {caption === undefined ? null : <Text style={[styles.caption, { color: colors.caption }]}>{caption}</Text>}
  </View>
);
