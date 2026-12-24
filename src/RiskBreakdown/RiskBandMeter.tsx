import React from 'react';

import { StyleSheet, View } from 'react-native';

import { Text } from '../theme/Text';
import { useFeedbackUi } from '../context/FeedbackUiContext';
import { scoreWidth } from './riskGroups';

import type { RiskBand } from './types';

const TRACK = 8;
const MARK_W = 3;
const MARK_H = 16;
const GAP = 2;

const styles = StyleSheet.create({
  wrap: { gap: 4, position: 'relative' },
  track: { flexDirection: 'row', gap: GAP, height: TRACK },
  segment: { borderRadius: GAP, flex: 1 },
  mark: { borderRadius: GAP, height: MARK_H, marginLeft: -MARK_W / 2, position: 'absolute', top: (TRACK - MARK_H) / 2, width: MARK_W },
  labels: { flexDirection: 'row' },
  label: { flex: 1, fontSize: 11, textAlign: 'center' },
  first: { textAlign: 'left' },
  last: { textAlign: 'right' },
});

export interface RiskBandMeterProps {
  score: number;
  maxScore: number;
  bands: readonly RiskBand[];
  label: string;
  hint: string;
  testID: string;
}

/** Equal-width coloured bands with a marker where the score sits and the band names below. */
export const RiskBandMeter = ({ score, maxScore, bands, label, hint, testID }: RiskBandMeterProps): React.ReactElement => {
  const { theme } = useFeedbackUi();
  const lastIndex = bands.length - 1;
  return (
    <View accessibilityHint={hint} accessibilityLabel={label} accessibilityRole="progressbar" style={styles.wrap} testID={testID}>
      <View style={styles.track}>
        {bands.map((band) => <View key={band.label} style={[styles.segment, { backgroundColor: band.color }]} />)}
        <View style={[styles.mark, { backgroundColor: theme.colors.text, left: scoreWidth(score, maxScore) }]} testID={`${testID}-mark`} />
      </View>
      <View style={styles.labels}>
        {bands.map((band, index) => (
          <Text key={band.label} numberOfLines={1} style={[styles.label, index === 0 ? styles.first : null, index === lastIndex ? styles.last : null, { color: theme.colors.textSecondary }]}>{band.label}</Text>
        ))}
      </View>
    </View>
  );
};
