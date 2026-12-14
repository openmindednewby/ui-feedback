import React from 'react';

import { ScoreBar } from '../ScoreBar/ScoreBar';
import { useFeedbackUi as useUi } from '../context/FeedbackUiContext';

/** Showcase story: ScoreBar with an opt-in look (14 px tall, 3 px radius, 1 px edge in the secondary text colour). */
export const ScoreBarLookShowcase = (): React.ReactElement => {
  const { theme } = useUi();
  return (
    <ScoreBar
      colors={{ fill: theme.colors.text, track: theme.colors.surface, mark: theme.colors.text, edge: theme.colors.textSecondary }}
      hint="showcase.scoreBarLook.hint"
      label="showcase.scoreBarLook.label"
      look={{ height: 14, radius: 3 }}
      testID="showcase-scorebar-look"
      threshold={null}
      value={0.6}
    />
  );
};
