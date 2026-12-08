import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useFeedbackUi } from '../context/FeedbackUiContext';
import { TestStepState } from './TestStepState';

const SIZE = 14;
const RING = 2;

const styles = StyleSheet.create({ mark: { borderRadius: SIZE / RING, borderWidth: RING, height: SIZE, width: SIZE } });

/** The round state mark of one step: filled when done, ringed while running, hollow while waiting. */
export const StepMark = ({ state }: { state: TestStepState }): React.ReactElement => {
  const { theme } = useFeedbackUi();
  const done = theme.semantic.success?.['500'] ?? theme.palette.primary['500'];
  const colour = state === TestStepState.Done ? done : state === TestStepState.Running ? theme.palette.primary['500'] : theme.colors.border;
  return <View style={[styles.mark, { borderColor: colour, backgroundColor: state === TestStepState.Done ? colour : 'transparent' }]} />;
};

export default StepMark;
