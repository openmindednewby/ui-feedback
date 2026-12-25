import { DEFAULT_THEME_CONFIG, resolveTheme, ThemeMode, type ResolvedTheme } from '@dloizides/theme-web';
import { render, screen } from '@testing-library/react';

import { AttentionCard } from '../AttentionCard/AttentionCard';
import { UiProvider, type UiTheme } from '../index';

interface AppCorners {
  sm: number;
  lg: string;
}

describe('UiTheme accepts the themes apps already pass', () => {
  it('with the resolved theme of theme-web 1.8.0, compiles without a cast and keeps the part corner', () => {
    const resolved: ResolvedTheme = resolveTheme(DEFAULT_THEME_CONFIG, ThemeMode.Light);
    const theme: UiTheme = resolved;

    render(<UiProvider t={(key) => key} theme={theme}><AttentionCard message="Why" testID="card" title="Next" /></UiProvider>);

    expect(getComputedStyle(screen.getByTestId('card')).borderTopLeftRadius).toBe('12px');
  });

  it('with an app theme that names its own corners, compiles without a cast and keeps the part corner', () => {
    const corners: AppCorners = { sm: 2, lg: '8px' };
    const resolved = { ...resolveTheme(DEFAULT_THEME_CONFIG, ThemeMode.Light), radii: corners };
    const theme: UiTheme = resolved;

    render(<UiProvider t={(key) => key} theme={theme}><AttentionCard message="Why" testID="card" title="Next" /></UiProvider>);

    expect(getComputedStyle(screen.getByTestId('card')).borderTopLeftRadius).toBe('12px');
  });
});
