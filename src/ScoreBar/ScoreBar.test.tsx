import { render, screen } from '@testing-library/react';

import { ScoreBar, scorePercentOf } from './ScoreBar';

const COLORS = { fill: 'rgb(1, 2, 3)', track: 'rgb(4, 5, 6)', mark: 'rgb(7, 8, 9)' };

describe('scorePercentOf', () => {
  it.each([
    [-0.2, '0%'],
    [0.42, '42%'],
    [1.5, '100%'],
  ])('with %s, returns %s', (value, expected) => {
    const input = value;

    const percent = scorePercentOf(input);

    expect(percent).toBe(expected);
  });
});

describe('ScoreBar', () => {
  it('without a threshold, renders no marker', () => {
    render(<ScoreBar colors={COLORS} hint="Score against the threshold" label="Score 42%" testID="score" threshold={null} value={0.42} />);

    const marker = screen.queryByTestId('score-threshold');

    expect(marker).toBeNull();
  });

  it('with a threshold, places the marker at its percentage', () => {
    render(<ScoreBar colors={COLORS} hint="Score against the threshold" label="Score 42%" testID="score" threshold={0.8} value={0.42} />);

    const left = getComputedStyle(screen.getByTestId('score-threshold')).left;

    expect(left).toBe('80%');
  });
});
