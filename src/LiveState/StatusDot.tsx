import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

const DOT = 8;
const RING = 14;

const styles = StyleSheet.create({
  dot: { borderRadius: DOT / 2, height: DOT, width: DOT },
  label: { fontSize: 13 },
  ring: { alignItems: 'center', borderRadius: RING / 2, borderWidth: 1.5, height: RING, justifyContent: 'center', width: RING },
  row: { alignItems: 'center', flexDirection: 'row', gap: 6, minHeight: 24 },
  slot: { alignItems: 'center', height: RING, justifyContent: 'center', width: RING },
});

export interface StatusDotProps {
  label: string;
  dotColor: string;
  textColor: string;
  busy?: boolean;
  testID?: string;
}

/** A quiet status: a small dot and plain text, the dot ringed while the work is running. */
export const StatusDot = ({ label, dotColor, textColor, busy = false, testID }: StatusDotProps): React.ReactElement => (
  <View {...{ dataSet: { busy: busy ? 'yes' : 'no' } }} style={styles.row} testID={testID}>
    <View style={busy ? [styles.ring, { borderColor: dotColor }] : styles.slot}>
      <View style={[styles.dot, { backgroundColor: dotColor }]} />
    </View>
    <Text style={[styles.label, { color: textColor }]}>{label}</Text>
  </View>
);
