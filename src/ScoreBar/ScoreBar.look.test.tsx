import { render, screen } from '@testing-library/react';

import { ScoreBar } from './ScoreBar';

const COLORS = { fill: 'rgb(1, 2, 3)', track: 'rgb(4, 5, 6)', mark: 'rgb(7, 8, 9)' };

describe('ScoreBar look', () => {
  it('with height, radius and edge colour, draws the track with them', () => {
    render(<ScoreBar colors={{ ...COLORS, edge: 'rgb(10, 11, 12)' }} hint="h" label="l" look={{ height: 14, radius: 3 }} testID="bar" threshold={null} value={0.5} />);

    const s = getComputedStyle(screen.getByTestId('bar'));

    expect({ h: s.height, r: s.borderTopLeftRadius, w: s.borderTopWidth, c: s.borderTopColor }).toEqual({ h: '14px', r: '3px', w: '1px', c: 'rgba(10,11,12,1.00)' });
  });

  it('with no look, keeps the 6 px bar with no edge', () => {
    render(<ScoreBar colors={COLORS} hint="h" label="l" testID="bar" threshold={null} value={0.5} />);

    const s = getComputedStyle(screen.getByTestId('bar'));

    expect({ h: s.height, w: s.borderTopWidth }).toEqual({ h: '6px', w: '0px' });
  });
});
