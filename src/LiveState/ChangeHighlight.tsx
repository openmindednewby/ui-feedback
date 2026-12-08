import React from 'react';

import { View, type StyleProp, type ViewStyle } from 'react-native';

export interface ChangeHighlightProps {
  active: boolean;
  color: string;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/** Tints its content while `active`, so a row that just changed stands out; no motion. */
export const ChangeHighlight = ({ active, color, children, style, testID }: ChangeHighlightProps): React.ReactElement => (
  <View {...{ dataSet: { highlight: active ? 'on' : 'off' } }} style={[style, active ? { backgroundColor: color } : null]} testID={testID}>
    {children}
  </View>
);
