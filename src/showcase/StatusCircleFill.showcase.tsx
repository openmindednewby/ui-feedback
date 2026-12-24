import React from 'react';

import { View } from 'react-native';

import { useFeedbackUi } from '../context/FeedbackUiContext';
import { StatusCircle } from '../StatusCircle/StatusCircle';

const GAP = 12;
const SIZE = 28;

/** Showcase story: the open ring, a filled 28 px circle and a filled square. */
export const StatusCircleFillShowcase = (): React.ReactElement => {
  const { colors, semantic } = useFeedbackUi().theme;
  const error = semantic.error['500'];
  return (
    <View style={{ flexDirection: 'row', gap: GAP }}>
      <StatusCircle color={error} glyph="!" testID="showcase-status-circle-ring" />
      <StatusCircle color={colors.background} fill={error} glyph="!" size={SIZE} testID="showcase-status-circle-fill" />
      <StatusCircle color={colors.background} fill={error} glyph="!" shape="square" size={SIZE} testID="showcase-status-circle-square" />
    </View>
  );
};
