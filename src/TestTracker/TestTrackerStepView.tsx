import React from 'react';

import { StyleSheet, View } from 'react-native';

import { Text } from '../theme/Text';
import { useFeedbackUi } from '../context/FeedbackUiContext';
import { StepMark } from './StepMark';
import { TestStepState } from './TestStepState';
import { TestTrackerLayout } from './TestTrackerLayout';

import type { TestStepStateLabels, TestTrackerStep } from './types';

const MIN_HIT = 44;
const CARD_WIDTH = 150;

const styles = StyleSheet.create({
  body: { flex: 1, gap: 2, minWidth: 0 },
  card: { borderRadius: 8, borderWidth: 1, gap: 6, minHeight: MIN_HIT, padding: 10, width: CARD_WIDTH },
  detail: { fontSize: 12 },
  head: { alignItems: 'center', flexDirection: 'row', gap: 8 },
  label: { flexShrink: 1, fontSize: 14, fontWeight: '700' },
  row: { alignItems: 'center', flexDirection: 'row', gap: 10, minHeight: MIN_HIT, paddingVertical: 6 },
  state: { fontSize: 12, fontWeight: '600' },
});

interface StepViewProps {
  step: TestTrackerStep;
  stateLabels: TestStepStateLabels;
  layout: TestTrackerLayout;
}

/** One step of the tracker as a row (list layout) or a card (strip layout), naming its state in words. */
export const TestTrackerStepView = ({ step, stateLabels, layout }: StepViewProps): React.ReactElement => {
  const { theme } = useFeedbackUi();
  const stateText = stateLabels[step.state];
  const stateColour = step.state === TestStepState.Done ? theme.semanticText?.success ?? theme.colors.text : theme.colors.textSecondary;
  const detail = step.detail === undefined ? null : <Text numberOfLines={2} style={[styles.detail, { color: theme.colors.textSecondary }]}>{step.detail}</Text>;
  const a11y = `${step.label}: ${stateText}`;
  if (layout === TestTrackerLayout.Strip) {
    return (
      <View accessibilityLabel={a11y} style={[styles.card, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]} testID={`test-step-${step.key}`}>
        <View style={styles.head}><StepMark state={step.state} /><Text numberOfLines={1} style={[styles.label, { color: theme.colors.text }]}>{step.label}</Text></View>
        {detail}
        <Text style={[styles.state, { color: stateColour }]}>{stateText}</Text>
      </View>
    );
  }
  return (
    <View accessibilityLabel={a11y} style={styles.row} testID={`test-step-${step.key}`}>
      <StepMark state={step.state} />
      <View style={styles.body}><Text numberOfLines={1} style={[styles.label, { color: theme.colors.text }]}>{step.label}</Text>{detail}</View>
      <Text style={[styles.state, { color: stateColour }]}>{stateText}</Text>
    </View>
  );
};

export default TestTrackerStepView;
