import React from 'react';

import { StyleSheet, View } from 'react-native';

import { FeedbackUiProvider } from '../context/FeedbackUiContext';
import { RiskBreakdown } from '../RiskBreakdown/RiskBreakdown';

import type { FeedbackTheme } from '../context/FeedbackUiContext';
import type { RiskBreakdownLabels, RiskFactorItem } from '../RiskBreakdown/types';

const PANEL_WIDTH = 380;
const SCORE = 85;
const CAPPED_HEIGHT = 360;

const styles = StyleSheet.create({ row: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 }, panel: { maxWidth: PANEL_WIDTH, width: '100%' } });

const LABELS: RiskBreakdownLabels = {
  title: 'showcase.riskBreakdown.title',
  scoreCaption: 'showcase.riskBreakdown.score',
  outOf: 'showcase.riskBreakdown.outOf',
  heading: (count) => `showcase.riskBreakdown.heading ${String(count)}`,
  groupCount: (count) => `x${String(count)}`,
  showAll: (count) => `showcase.riskBreakdown.showAll ${String(count)}`,
  showLess: 'showcase.riskBreakdown.showLess',
  toggleHint: 'showcase.riskBreakdown.toggleHint',
  empty: 'showcase.riskBreakdown.empty',
  meter: 'showcase.riskBreakdown.meter',
  meterHint: 'showcase.riskBreakdown.meterHint',
  close: 'showcase.riskBreakdown.close',
  closeHint: 'showcase.riskBreakdown.closeHint',
  method: 'showcase.riskBreakdown.method',
  methodHint: 'showcase.riskBreakdown.methodHint',
};

const FACTORS: readonly RiskFactorItem[] = [
  { tag: 'Alpha', group: 'List one', detail: 'AA', weight: 1 },
  { tag: 'Alpha', group: 'List one', detail: 'BB', weight: 0.8 },
  { tag: 'Beta', group: 'List two', detail: 'AA', weight: 1 },
  { tag: 'Beta', group: 'List three', detail: 'CC', weight: 0.95 },
  { tag: 'Beta', group: 'List four', weight: 0.9 },
  { tag: 'Alpha', group: 'List five', detail: 'DD', weight: 0.7 },
  { tag: 'Beta', group: 'List six', detail: 'EE', weight: 0.6 },
  { tag: 'Alpha', group: 'List seven', detail: 'FF', weight: 0.4 },
];

export interface RiskBreakdownShowcaseProps {
  theme: FeedbackTheme;
}

/** Showcase story: a breakdown with more groups than fit, one capped with Close pinned, and an empty one. */
export const RiskBreakdownShowcase = ({ theme }: RiskBreakdownShowcaseProps): React.ReactElement => {
  const bands = [
    { label: 'showcase.riskBreakdown.band1', color: theme.colors.border },
    { label: 'showcase.riskBreakdown.band2', color: theme.colors.textSecondary },
    { label: 'showcase.riskBreakdown.band3', color: theme.palette.primary['500'] },
    { label: 'showcase.riskBreakdown.band4', color: theme.semantic.error['500'] },
  ];
  return (
    <FeedbackUiProvider t={(key) => key} theme={theme}>
      <View style={styles.row}>
        <View style={styles.panel}>
          <RiskBreakdown bandLabel="showcase.riskBreakdown.band4" bands={bands} factors={FACTORS} labels={LABELS} score={SCORE} testID="risk-breakdown-full" onClose={() => undefined} onMethodPress={() => undefined} />
        </View>
        <View style={styles.panel}>
          <RiskBreakdown bandLabel="showcase.riskBreakdown.band4" bands={bands} factors={FACTORS} labels={LABELS} maxHeight={CAPPED_HEIGHT} score={SCORE} testID="risk-breakdown-capped" visibleCount={FACTORS.length} onClose={() => undefined} onMethodPress={() => undefined} />
        </View>
        <View style={styles.panel}>
          <RiskBreakdown bandLabel="showcase.riskBreakdown.band1" bands={bands} factors={[]} labels={LABELS} score={0} testID="risk-breakdown-empty" onClose={() => undefined} />
        </View>
      </View>
    </FeedbackUiProvider>
  );
};
