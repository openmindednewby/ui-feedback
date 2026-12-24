import React, { useMemo, useState } from 'react';

import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Text } from '../theme/Text';
import { useFeedbackUi } from '../context/FeedbackUiContext';
import { RiskBandMeter } from './RiskBandMeter';
import { RiskGroupRow } from './RiskGroupRow';
import { bandIndexOf, groupRiskFactors, visibleGroups } from './riskGroups';

import type { RiskBand, RiskBreakdownLabels, RiskFactorItem } from './types';

const MIN_HIT = 44;
const DEFAULT_MAX = 100;
const DEFAULT_VISIBLE = 6;
const CHIP_RADIUS = 12;
const CLOSE_RADIUS = 8;
export const RISK_BREAKDOWN_TEST_ID = 'risk-breakdown';

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  list: { flexGrow: 0, flexShrink: 1, minHeight: 0 },
  listContent: { gap: 8 },
  title: { fontSize: 15, fontWeight: '700' },
  scoreRow: { alignItems: 'flex-end', flexDirection: 'row', justifyContent: 'space-between' },
  caption: { fontSize: 12 },
  score: { fontSize: 26, fontVariant: ['tabular-nums'], fontWeight: '700' },
  outOf: { fontSize: 14, fontWeight: '400' },
  band: { borderRadius: CHIP_RADIUS, borderWidth: 1, fontSize: 13, fontWeight: '600', overflow: 'hidden', paddingHorizontal: 10, paddingVertical: 2 },
  heading: { fontSize: 14, fontWeight: '700', marginTop: 4 },
  note: { fontSize: 13 },
  link: { justifyContent: 'center', minHeight: MIN_HIT, minWidth: MIN_HIT },
  linkText: { fontSize: 13, fontWeight: '600' },
  foot: { alignItems: 'center', borderTopWidth: StyleSheet.hairlineWidth, flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', paddingTop: 4 },
  close: { alignItems: 'center', borderRadius: CLOSE_RADIUS, borderWidth: 1, justifyContent: 'center', marginLeft: 'auto', minHeight: MIN_HIT, minWidth: MIN_HIT, paddingHorizontal: 14 },
});

export interface RiskBreakdownProps {
  score: number;
  bandLabel: string;
  bands: readonly RiskBand[];
  factors: readonly RiskFactorItem[];
  labels: RiskBreakdownLabels;
  onClose: () => void;
  onMethodPress?: () => void;
  maxScore?: number;
  visibleCount?: number;
  maxHeight?: number;
  testID?: string;
}

interface LinkButtonProps {
  label: string;
  hint: string;
  testID: string;
  onPress: () => void;
}

const LinkButton = ({ label, hint, testID, onPress }: LinkButtonProps): React.ReactElement => {
  const { theme } = useFeedbackUi();
  return (
    <Pressable accessibilityHint={hint} accessibilityLabel={label} accessibilityRole="button" style={styles.link} testID={testID} onPress={onPress}>
      <Text style={[styles.linkText, { color: theme.palette.primary['500'] }]}>{label}</Text>
    </Pressable>
  );
};

/** A score, its band meter and its factors folded by tag and group; with maxHeight only the factor list scrolls, Close stays pinned. */
export const RiskBreakdown = ({ score, bandLabel, bands, factors, labels, onClose, onMethodPress, maxScore = DEFAULT_MAX, visibleCount = DEFAULT_VISIBLE, maxHeight, testID = RISK_BREAKDOWN_TEST_ID }: RiskBreakdownProps): React.ReactElement => {
  const { theme } = useFeedbackUi();
  const [expanded, setExpanded] = useState(false);
  const groups = useMemo(() => groupRiskFactors(factors), [factors]);
  const shown = visibleGroups(groups, expanded, visibleCount);
  const bandColor = bands[bandIndexOf(score, maxScore, bands.length)]?.color ?? theme.colors.border;
  const text = { color: theme.colors.text };
  const muted = { color: theme.colors.textSecondary };
  return (
    <View style={[styles.wrap, maxHeight === undefined ? null : { maxHeight }]} testID={testID}>
      <Text accessibilityRole="header" style={[styles.title, text]}>{labels.title}</Text>
      <View style={styles.scoreRow}>
        <View>
          <Text style={[styles.caption, muted]}>{labels.scoreCaption}</Text>
          <Text style={[styles.score, text]} testID={`${testID}-score`}>{String(score)}<Text style={[styles.outOf, muted]}>{` ${labels.outOf}`}</Text></Text>
        </View>
        <Text style={[styles.band, text, { borderColor: bandColor }]} testID={`${testID}-band`}>{bandLabel}</Text>
      </View>
      <RiskBandMeter bands={bands} hint={labels.meterHint} label={labels.meter} maxScore={maxScore} score={score} testID={`${testID}-meter`} />
      <ScrollView contentContainerStyle={styles.listContent} style={styles.list} testID={`${testID}-list`}>
        <Text accessibilityRole="header" style={[styles.heading, text]} testID={`${testID}-heading`}>{labels.heading(factors.length)}</Text>
        {factors.length === 0 ? <Text style={[styles.note, muted]} testID={`${testID}-none`}>{labels.empty}</Text> : null}
        {shown.map((group) => <RiskGroupRow key={group.key} countLabel={labels.groupCount(group.count)} group={group} testID={`${testID}-group`} />)}
        {groups.length > visibleCount ? <LinkButton hint={labels.toggleHint} label={expanded ? labels.showLess : labels.showAll(groups.length)} testID={`${testID}-toggle`} onPress={() => setExpanded((value) => !value)} /> : null}
      </ScrollView>
      <View style={[styles.foot, { borderColor: theme.colors.border }]}>
        {onMethodPress !== undefined && labels.method !== undefined ? <LinkButton hint={labels.methodHint ?? labels.method} label={labels.method} testID={`${testID}-method`} onPress={onMethodPress} /> : null}
        <Pressable accessibilityHint={labels.closeHint} accessibilityLabel={labels.close} accessibilityRole="button" style={[styles.close, { borderColor: theme.colors.border }]} testID={`${testID}-close`} onPress={onClose}>
          <Text style={[styles.linkText, text]}>{labels.close}</Text>
        </Pressable>
      </View>
    </View>
  );
};
