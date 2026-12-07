import { fireEvent, render, screen } from '@testing-library/react';

import { RiskBreakdown } from './RiskBreakdown';

import type { RiskBreakdownLabels, RiskFactorItem } from './types';

const LABELS: RiskBreakdownLabels = {
  title: 'Breakdown',
  scoreCaption: 'Score',
  outOf: '/ 100',
  heading: (count) => `Factors (${String(count)})`,
  groupCount: (count) => `x${String(count)}`,
  showAll: (count) => `Show all ${String(count)}`,
  showLess: 'Show fewer',
  toggleHint: 'Shows or hides the remaining groups',
  empty: 'No factors',
  meter: 'Score 85 of 100',
  meterHint: 'Where the score sits on the bands',
  close: 'Close',
  closeHint: 'Closes the breakdown',
  method: 'How is this calculated?',
  methodHint: 'Opens the method',
};

const BANDS = [
  { label: 'One', color: 'rgb(1, 1, 1)' },
  { label: 'Two', color: 'rgb(2, 2, 2)' },
  { label: 'Three', color: 'rgb(3, 3, 3)' },
  { label: 'Four', color: 'rgb(4, 4, 4)' },
];

const factorsOf = (groupCount: number): RiskFactorItem[] => Array.from({ length: groupCount }, (_, index) => ({ tag: 'Tag', group: `Group ${String(index)}`, detail: 'ZZ', weight: index / groupCount }));

interface RenderOptions {
  onClose?: () => void;
  onMethodPress?: () => void;
  maxHeight?: number;
}

function renderBreakdown(factors: readonly RiskFactorItem[], options: RenderOptions = {}): void {
  render(<RiskBreakdown bandLabel="High" bands={BANDS} factors={factors} labels={LABELS} maxHeight={options.maxHeight} score={85} onClose={options.onClose ?? jest.fn()} onMethodPress={options.onMethodPress} />);
}

const CAPPED_HEIGHT = 320;

describe('RiskBreakdown', () => {
  it('with eight groups, shows six until show-all is pressed', () => {
    renderBreakdown(factorsOf(8));

    fireEvent.click(screen.getByTestId('risk-breakdown-toggle'));

    expect(screen.getAllByTestId('risk-breakdown-group')).toHaveLength(8);
  });

  it('when expanded, show-all toggles back to six groups', () => {
    renderBreakdown(factorsOf(8));
    fireEvent.click(screen.getByTestId('risk-breakdown-toggle'));

    fireEvent.click(screen.getByTestId('risk-breakdown-toggle'));

    expect(screen.getAllByTestId('risk-breakdown-group')).toHaveLength(6);
  });

  it('with six groups or fewer, offers no show-all', () => {
    renderBreakdown(factorsOf(6));

    const toggle = screen.queryByTestId('risk-breakdown-toggle');

    expect(toggle).toBeNull();
  });

  it('with repeated factors, the heading counts factors not groups', () => {
    const factors = [...factorsOf(2), ...factorsOf(2)];

    renderBreakdown(factors);

    expect(screen.getByTestId('risk-breakdown-heading').textContent).toBe('Factors (4)');
  });

  it('with no factors, shows the empty note and no groups', () => {
    renderBreakdown([]);

    const groups = screen.queryAllByTestId('risk-breakdown-group');

    expect({ groups: groups.length, note: screen.getByTestId('risk-breakdown-none').textContent }).toEqual({ groups: 0, note: 'No factors' });
  });

  it('when close is pressed, calls onClose', () => {
    const onClose = jest.fn();
    renderBreakdown(factorsOf(1), { onClose });

    fireEvent.click(screen.getByTestId('risk-breakdown-close'));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('when the method link is pressed, calls onMethodPress', () => {
    const onMethodPress = jest.fn();
    renderBreakdown(factorsOf(1), { onMethodPress });

    fireEvent.click(screen.getByTestId('risk-breakdown-method'));

    expect(onMethodPress).toHaveBeenCalledTimes(1);
  });

  it('without onMethodPress, renders no method link', () => {
    renderBreakdown(factorsOf(1));

    const link = screen.queryByTestId('risk-breakdown-method');

    expect(link).toBeNull();
  });

  it('with a group of country details, shows each detail once with the formatted weight', () => {
    const factors = [{ tag: 'Tag', group: 'G', detail: 'AA', weight: 0.904 }, { tag: 'Tag', group: 'G', detail: 'AA', weight: 0.5 }, { tag: 'Tag', group: 'G', detail: 'BB', weight: 0.1 }];

    renderBreakdown(factors);

    expect({ details: screen.getByTestId('risk-breakdown-group-details').textContent, weight: screen.getByTestId('risk-breakdown-group-weight').textContent }).toEqual({ details: 'AA, BB', weight: '90%' });
  });

  it('with a maxHeight, caps the panel to that height', () => {
    renderBreakdown(factorsOf(12), { maxHeight: CAPPED_HEIGHT });

    const panel = screen.getByTestId('risk-breakdown');

    expect(panel.style.maxHeight).toBe(`${String(CAPPED_HEIGHT)}px`);
  });

  it('with many groups expanded, keeps Close and the title outside the scrolling factor list', () => {
    renderBreakdown(factorsOf(12), { maxHeight: CAPPED_HEIGHT });

    fireEvent.click(screen.getByTestId('risk-breakdown-toggle'));

    const list = screen.getByTestId('risk-breakdown-list');
    expect({ close: list.contains(screen.getByTestId('risk-breakdown-close')), score: list.contains(screen.getByTestId('risk-breakdown-score')), groups: screen.getAllByTestId('risk-breakdown-group').every((group) => list.contains(group)) }).toEqual({ close: false, score: false, groups: true });
  });
});
