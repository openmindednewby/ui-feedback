import { render, screen } from '@testing-library/react';

import { ScoreRing, scoreRingTextOf } from './ScoreRing';

const COLORS = { track: 'rgb(1, 1, 1)', ink: 'rgb(2, 2, 2)', caption: 'rgb(3, 3, 3)' };

describe('scoreRingTextOf', () => {
  it('with a 0.938 score, returns the whole percent "94%"', () => {
    const text = scoreRingTextOf(0.938);

    expect(text).toBe('94%');
  });

  it('with no score, returns a dash', () => {
    const text = scoreRingTextOf(null);

    expect(text).toBe('–');
  });

  it('with a score above 1, clamps to "100%"', () => {
    const text = scoreRingTextOf(1.4);

    expect(text).toBe('100%');
  });
});

describe('ScoreRing', () => {
  it('with no size or track, draws a 96 px circle with an 8 px track in the track colour', () => {
    render(<ScoreRing colors={COLORS} label="Similarity 71%" testID="ring" value={0.71} />);

    const ring = getComputedStyle(screen.getByTestId('ring'));

    expect({ w: ring.width, h: ring.height, edge: ring.borderTopWidth, radius: ring.borderTopLeftRadius, color: ring.borderTopColor }).toEqual({ w: '96px', h: '96px', edge: '8px', radius: '48px', color: 'rgba(1,1,1,1.00)' });
  });

  it('with a score, sets the number at 20 px / 700 in the ink colour', () => {
    render(<ScoreRing colors={COLORS} label="Similarity 71%" testID="ring" value={0.71} />);

    const number = getComputedStyle(screen.getByText('71%'));

    expect({ size: number.fontSize, weight: number.fontWeight, color: number.color }).toEqual({ size: '20px', weight: '700', color: 'rgb(2, 2, 2)' });
  });

  it('with a size and track, uses them and keeps the radius at half the size', () => {
    render(<ScoreRing colors={COLORS} label="Similarity" size={64} testID="ring" track={6} value={null} />);

    const ring = getComputedStyle(screen.getByTestId('ring'));

    expect({ w: ring.width, edge: ring.borderTopWidth, radius: ring.borderTopLeftRadius, label: screen.getByTestId('ring').getAttribute('aria-label') }).toEqual({ w: '64px', edge: '6px', radius: '32px', label: 'Similarity' });
  });
});
