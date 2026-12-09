import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { FeedbackUiProvider } from '../context/FeedbackUiContext';
import { TestStepState } from '../TestTracker/TestStepState';
import { TestTracker } from '../TestTracker/TestTracker';
import { TestTrackerLayout } from '../TestTracker/TestTrackerLayout';

import type { FeedbackTheme } from '../context/FeedbackUiContext';
import type { TestTrackerStep } from '../TestTracker/types';

const styles = StyleSheet.create({ col: { gap: 16 }, preview: { borderRadius: 16, borderWidth: 1, gap: 8, padding: 12 } });

const STEPS: TestTrackerStep[] = [
  { key: 'consent', label: 'showcase.testTracker.consent', detail: 'showcase.testTracker.consentDetail', state: TestStepState.Done },
  { key: 'doc', label: 'showcase.testTracker.document', detail: 'showcase.testTracker.documentDetail', state: TestStepState.Done },
  { key: 'live', label: 'showcase.testTracker.liveness', detail: 'showcase.testTracker.livenessDetail', state: TestStepState.Running },
  { key: 'aml', label: 'showcase.testTracker.aml', state: TestStepState.Next },
];
const LABELS = { [TestStepState.Done]: 'showcase.testTracker.done', [TestStepState.Running]: 'showcase.testTracker.running', [TestStepState.Next]: 'showcase.testTracker.next' };

export interface TestTrackerShowcaseProps {
  theme: FeedbackTheme;
}

/** Showcase story: the list layout with a preview slot and the strip layout. */
export const TestTrackerShowcase = ({ theme }: TestTrackerShowcaseProps): React.ReactElement => (
  <FeedbackUiProvider t={(key) => key} theme={theme}>
    <View style={styles.col}>
      <TestTracker
        preview={<View style={[styles.preview, { borderColor: theme.colors.border }]}><Text style={{ color: theme.colors.text }}>showcase.testTracker.preview</Text></View>}
        progressText="showcase.testTracker.progress"
        stateLabels={LABELS}
        steps={STEPS}
        testID="test-tracker-list"
        title="showcase.testTracker.title"
      />
      <TestTracker layout={TestTrackerLayout.Strip} progressText="showcase.testTracker.progress" stateLabels={LABELS} steps={STEPS} testID="test-tracker-strip" title="showcase.testTracker.title" />
    </View>
  </FeedbackUiProvider>
);
