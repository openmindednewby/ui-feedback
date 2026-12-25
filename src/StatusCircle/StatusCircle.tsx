import React from 'react';

import { StyleSheet, View } from 'react-native';

import { Text } from '../theme/Text';

const DEFAULT_SIZE = 18;
const RING_WIDTH = 1.5;
const SQUARE_RADIUS = 4;

const styles = StyleSheet.create({
  glyph: { fontSize: 10, fontWeight: '700', lineHeight: 12 },
  ring: { alignItems: 'center', borderWidth: RING_WIDTH, justifyContent: 'center' },
});

export interface StatusCircleProps {
  glyph?: string;
  icon?: React.ReactNode;
  color: string;
  size?: number;
  /** Fills the shape and its edge with this colour; `color` still draws the glyph. */
  fill?: string;
  shape?: 'circle' | 'square';
  testID?: string;
}

/** A decorative status mark: an icon node or glyph inside a ring or a filled shape; the row beside it carries the accessible text. */
export const StatusCircle = ({ glyph, icon, color, size = DEFAULT_SIZE, fill, shape = 'circle', testID }: StatusCircleProps): React.ReactElement => (
  <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[styles.ring, { borderColor: fill ?? color, borderRadius: shape === 'square' ? SQUARE_RADIUS : size / 2, height: size, width: size }, fill === undefined ? null : { backgroundColor: fill }]} testID={testID}>
    {icon !== undefined && icon !== null ? icon : <Text style={[styles.glyph, { color }]}>{glyph ?? ''}</Text>}
  </View>
);
