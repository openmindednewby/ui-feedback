import React from 'react';

import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '../theme/Text';

const DOT = 8;
const MIN_TAP = 44;

const styles = StyleSheet.create({
  dot: { borderRadius: DOT / 2, height: DOT, width: DOT },
  hit: { justifyContent: 'center', minHeight: MIN_TAP, minWidth: MIN_TAP },
  label: { fontSize: 13, fontWeight: '600' },
  pill: { alignItems: 'center', borderRadius: 999, borderWidth: 1, flexDirection: 'row', gap: 8, paddingHorizontal: 14, paddingVertical: 6 },
});

export interface UpdatesPillProps {
  label: string;
  accessibilityHint: string;
  dotColor: string;
  textColor: string;
  borderColor: string;
  onPress: () => void;
  testID?: string;
}

/** A pill that says how many items changed while you looked elsewhere; pressing it takes you to them. */
export const UpdatesPill = ({ label, accessibilityHint, dotColor, textColor, borderColor, onPress, testID }: UpdatesPillProps): React.ReactElement => (
  <Pressable accessibilityHint={accessibilityHint} accessibilityLabel={label} accessibilityRole="button" style={styles.hit} testID={testID} onPress={onPress}>
    <View style={[styles.pill, { borderColor }]}>
      <View style={[styles.dot, { backgroundColor: dotColor }]} />
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </View>
  </Pressable>
);
