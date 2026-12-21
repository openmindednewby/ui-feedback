import React from 'react';

import { View } from 'react-native';

import { ScoreRing } from '../ScoreRing/ScoreRing';
import { useFeedbackUi as useUi } from '../context/FeedbackUiContext';

const ROW = { flexDirection: 'row', flexWrap: 'wrap', gap: 16 } as const;

/** Showcase story: ScoreRing with a score and a caption, and with no score yet. */
export const ScoreRingShowcase = (): React.ReactElement => {
  const { colors } = useUi().theme;
  const ringColors = { track: colors.surfaceElevated, ink: colors.text, caption: colors.textSecondary };
  return (
    <View style={ROW} testID="showcase-score-ring">
      <ScoreRing caption="showcase.scoreRing.caption" colors={ringColors} label="showcase.scoreRing.scored" testID="showcase-score-ring-scored" value={0.94} />
      <ScoreRing colors={ringColors} label="showcase.scoreRing.none" testID="showcase-score-ring-none" value={null} />
    </View>
  );
};
