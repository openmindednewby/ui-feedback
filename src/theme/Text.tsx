import React from 'react';

import { Text as NativeText, type TextProps } from 'react-native';

import { useFeedbackUi } from '../context/FeedbackUiContext';

import { textFontOf } from './themeLook';

/** The text every part draws with: it takes the theme's `typography.textFont` when one is set; a font in `style` wins. */
export const Text = React.forwardRef<React.ElementRef<typeof NativeText>, TextProps>((props, ref) => {
  const fontFamily = textFontOf(useFeedbackUi().theme);
  return <NativeText {...props} ref={ref} style={fontFamily === undefined ? props.style : [{ fontFamily }, props.style]} />;
});

Text.displayName = 'Text';
