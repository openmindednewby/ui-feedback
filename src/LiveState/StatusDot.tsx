import React from 'react';

import { StyleSheet, View } from 'react-native';

import { Text } from '../theme/Text';
import { StatusDotLook } from './StatusDotLook';

const DOT = 8;
const RING = 14;
const LABEL_SIZE = 13;
const TIGHT_LINE = 16.9;

const styles = StyleSheet.create({
  dot: { borderRadius: DOT / 2, height: DOT, width: DOT },
  label: { fontSize: LABEL_SIZE },
  ring: { alignItems: 'center', borderRadius: RING / 2, borderWidth: 1.5, height: RING, justifyContent: 'center', width: RING },
  row: { alignItems: 'center', flexDirection: 'row', gap: 6, minHeight: 24 },
  tightRow: { minHeight: 0 },
  tightLabel: { lineHeight: TIGHT_LINE },
  slot: { alignItems: 'center', height: RING, justifyContent: 'center', width: RING },
});

export interface StatusDotProps {
  label: string;
  dotColor: string;
  textColor: string;
  busy?: boolean;
  testID?: string;
  look?: StatusDotLook;
}

/** A quiet status: a small dot and plain text, the dot ringed while the work is running. */
export const StatusDot = ({ label, dotColor, textColor, busy = false, testID, look = StatusDotLook.Standard }: StatusDotProps): React.ReactElement => {
  const tight = look === StatusDotLook.Tight;
  return (
  <View {...{ dataSet: { busy: busy ? 'yes' : 'no' } }} style={[styles.row, tight && styles.tightRow]} testID={testID}>
    <View style={busy ? [styles.ring, { borderColor: dotColor }] : styles.slot}>
      <View style={[styles.dot, { backgroundColor: dotColor }]} />
    </View>
    <Text style={[styles.label, tight && styles.tightLabel, { color: textColor }]}>{label}</Text>
  </View>
  );
};
