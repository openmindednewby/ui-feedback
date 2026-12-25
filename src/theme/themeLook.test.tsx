import { render, screen } from '@testing-library/react';

import { AttentionCard } from '../AttentionCard/AttentionCard';
import { FeedbackUiProvider, useFeedbackUi } from '../context/FeedbackUiContext';

const Themed = ({ extra, children }: { extra: object; children: React.ReactNode }): React.ReactElement => {
  const { t, theme } = useFeedbackUi();
  return <FeedbackUiProvider t={t} theme={{ ...theme, ...extra }}>{children}</FeedbackUiProvider>;
};
const lookOf = (extra: object): { corner: string; font: string } => {
  render(<Themed extra={extra}><AttentionCard message="Why" testID="card" title="Next" /></Themed>);
  return { corner: getComputedStyle(screen.getByTestId('card')).borderTopLeftRadius, font: getComputedStyle(screen.getByText('Why')).fontFamily };
};

describe('theme corners and text font', () => {
  it('with neither in the theme, keeps the part corner and the system font', () => {
    const look = lookOf({});

    expect(look.corner).toBe('12px');
    expect(look.font).not.toContain('Theme Font');
  });

  it('with both in the theme, draws the card corner and the text font', () => {
    const look = lookOf({ radii: { card: 20 }, typography: { textFont: 'Theme Font' } });

    expect(look.corner).toBe('20px');
    expect(look.font).toContain('Theme Font');
  });
});
