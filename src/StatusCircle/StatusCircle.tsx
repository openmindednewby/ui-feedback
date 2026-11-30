import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

const DEFAULT_SIZE = 18;
const RING_WIDTH = 1.5;

const styles = StyleSheet.create({
  glyph: { fontSize: 10, fontWeight: '700', lineHeight: 12 },
  ring: { alignItems: 'center', borderWidth: RING_WIDTH, justifyContent: 'center' },
});

export interface StatusCircleProps {
  glyph?: string;
  icon?: React.ReactNode;
  color: string;
  size?: number;
  testID?: string;
}

/** A decorative round status mark: an icon node or glyph inside a ring of one colour; the row beside it carries the accessible text. */
export const StatusCircle = ({ glyph, icon, color, size = DEFAULT_SIZE, testID }: StatusCircleProps): React.ReactElement => (
  <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[styles.ring, { borderColor: color, borderRadius: size / 2, height: size, width: size }]} testID={testID}>
    {icon !== undefined && icon !== null ? icon : <Text style={[styles.glyph, { color }]}>{glyph ?? ''}</Text>}
  </View>
);
