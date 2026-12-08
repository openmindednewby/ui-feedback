import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

const DOT = 8;

const styles = StyleSheet.create({
  dot: { borderRadius: DOT / 2, height: DOT, width: DOT },
  label: { fontSize: 13, fontWeight: '600' },
  row: { alignItems: 'center', flexDirection: 'row', gap: 6, minHeight: 24 },
});

export interface LiveIndicatorProps {
  isLive: boolean;
  liveLabel: string;
  offlineLabel: string;
  liveColor: string;
  offlineColor: string;
  testID?: string;
}

/** An always-on connection mark: a dot and a word, coloured by whether the live channel is open. */
export const LiveIndicator = ({ isLive, liveLabel, offlineLabel, liveColor, offlineColor, testID }: LiveIndicatorProps): React.ReactElement => {
  const color = isLive ? liveColor : offlineColor;
  return (
    <View {...{ dataSet: { live: isLive ? 'on' : 'off' } }} accessibilityLiveRegion="polite" style={styles.row} testID={testID}>
      <View style={[styles.dot, { backgroundColor: color }]} testID={testID === undefined ? undefined : `${testID}-dot`} />
      <Text style={[styles.label, { color }]}>{isLive ? liveLabel : offlineLabel}</Text>
    </View>
  );
};
