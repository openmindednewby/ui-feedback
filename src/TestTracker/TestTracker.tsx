import React from 'react';

import { ScrollView, StyleSheet, View } from 'react-native';

import { Text } from '../theme/Text';
import { useFeedbackUi } from '../context/FeedbackUiContext';
import { TestTrackerLayout } from './TestTrackerLayout';
import { TestTrackerStepView } from './TestTrackerStepView';

import type { TestTrackerProps } from './types';

export const TEST_TRACKER_TEST_ID = 'test-tracker';
const MAIN_MIN = 280;
const PREVIEW_BASIS = 260;

const styles = StyleSheet.create({
  head: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between' },
  main: { flexBasis: MAIN_MIN, flexGrow: 1, gap: 8, minWidth: 0 },
  preview: { flexBasis: PREVIEW_BASIS, flexGrow: 0, flexShrink: 1, minWidth: 0 },
  progress: { fontSize: 13 },
  split: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  strip: { gap: 10 },
  title: { fontSize: 16, fontWeight: '700' },
  wrap: { borderRadius: 8, borderWidth: 1, gap: 12, padding: 16 },
});

/** A test session's applicant steps as they run, as a list or a strip, with an optional preview and controls slot. */
export const TestTracker = ({ title, steps, stateLabels, progressText, layout = TestTrackerLayout.List, preview, footer, testID }: TestTrackerProps): React.ReactElement => {
  const { theme } = useFeedbackUi();
  const items = steps.map((step) => <TestTrackerStepView key={step.key} layout={layout} stateLabels={stateLabels} step={step} />);
  const list = layout === TestTrackerLayout.Strip
    ? <ScrollView horizontal contentContainerStyle={styles.strip} testID={`${testID ?? TEST_TRACKER_TEST_ID}-strip`}>{items}</ScrollView>
    : <View accessibilityRole="list" testID={`${testID ?? TEST_TRACKER_TEST_ID}-list`}>{items}</View>;
  return (
    <View style={[styles.wrap, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]} testID={testID ?? TEST_TRACKER_TEST_ID}>
      <View style={styles.split}>
        <View style={styles.main}>
          <View style={styles.head}>
            <Text accessibilityRole="header" style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
            {progressText === undefined ? null : <Text style={[styles.progress, { color: theme.colors.textSecondary }]}>{progressText}</Text>}
          </View>
          {list}
        </View>
        {preview === undefined ? null : <View style={styles.preview}>{preview}</View>}
      </View>
      {footer}
    </View>
  );
};

export default TestTracker;
