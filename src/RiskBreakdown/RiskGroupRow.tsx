import React from 'react';

import { StyleSheet, View } from 'react-native';

import { Text } from '../theme/Text';
import { useFeedbackUi } from '../context/FeedbackUiContext';
import { formatWeight, weightWidth } from './riskGroups';

import type { RiskFactorGroup } from './types';

const BAR = 4;
const CHIP_RADIUS = 10;

const styles = StyleSheet.create({
  row: { borderBottomWidth: StyleSheet.hairlineWidth, gap: 4, paddingVertical: 6 },
  head: { alignItems: 'center', flexDirection: 'row', gap: 8, justifyContent: 'space-between' },
  name: { alignItems: 'center', flexDirection: 'row', flexShrink: 1, flexWrap: 'wrap', gap: 6, minWidth: 0 },
  chip: { borderRadius: CHIP_RADIUS, fontSize: 12, fontWeight: '600', overflow: 'hidden', paddingHorizontal: 8, paddingVertical: 2 },
  group: { flexShrink: 1, fontSize: 13 },
  count: { fontSize: 12 },
  weight: { fontSize: 13, fontVariant: ['tabular-nums'], fontWeight: '700' },
  details: { fontSize: 12 },
  track: { borderRadius: BAR / 2, height: BAR, overflow: 'hidden' },
  fill: { borderRadius: BAR / 2, height: BAR },
});

export interface RiskGroupRowProps {
  group: RiskFactorGroup;
  countLabel: string;
  testID: string;
}

/** One folded group: tag chip, group name, count, details line, strongest weight as a percent and a thin bar. */
export const RiskGroupRow = ({ group, countLabel, testID }: RiskGroupRowProps): React.ReactElement => {
  const { theme } = useFeedbackUi();
  const muted = { color: theme.colors.textSecondary };
  return (
    <View style={[styles.row, { borderColor: theme.colors.border }]} testID={testID}>
      <View style={styles.head}>
        <View style={styles.name}>
          <Text style={[styles.chip, { backgroundColor: theme.colors.surface, color: theme.colors.text }]}>{group.tag}</Text>
          <Text style={[styles.group, { color: theme.colors.text }]}>{group.group}</Text>
          {group.count > 1 ? <Text style={[styles.count, muted]}>{countLabel}</Text> : null}
        </View>
        <Text style={[styles.weight, { color: theme.colors.text }]} testID={`${testID}-weight`}>{formatWeight(group.topWeight)}</Text>
      </View>
      {group.details.length > 0 ? <Text style={[styles.details, muted]} testID={`${testID}-details`}>{group.details.join(', ')}</Text> : null}
      <View style={[styles.track, { backgroundColor: theme.colors.border }]}>
        <View style={[styles.fill, { backgroundColor: theme.palette.primary['500'], width: weightWidth(group.topWeight) }]} />
      </View>
    </View>
  );
};
