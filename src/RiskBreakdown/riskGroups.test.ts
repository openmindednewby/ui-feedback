import { bandIndexOf, formatWeight, groupRiskFactors, scoreWidth, visibleGroups, weightWidth } from './riskGroups';

const FACTORS = [
  { tag: 'Alpha', group: 'List one', detail: 'AA', weight: 0.4 },
  { tag: 'Alpha', group: 'List one', detail: 'BB', weight: 0.9 },
  { tag: 'Alpha', group: 'List one', detail: 'AA', weight: 0.2 },
  { tag: 'Beta', group: 'List one', weight: 1 },
  { tag: 'Alpha', group: 'List two', detail: 'CC', weight: 0.5 },
];

describe('groupRiskFactors', () => {
  it('with factors sharing tag and group, folds them into one group with count and strongest weight', () => {
    const input = FACTORS;

    const groups = groupRiskFactors(input);

    expect(groups.find((group) => group.key === 'Alpha|List one')).toEqual({ key: 'Alpha|List one', tag: 'Alpha', group: 'List one', count: 3, details: ['AA', 'BB'], topWeight: 0.9 });
  });

  it('with mixed weights, orders groups strongest first', () => {
    const input = FACTORS;

    const groups = groupRiskFactors(input);

    expect(groups.map((group) => group.key)).toEqual(['Beta|List one', 'Alpha|List one', 'Alpha|List two']);
  });

  it('with the same group name under two tags, keeps them apart', () => {
    const input = FACTORS;

    const groups = groupRiskFactors(input);

    expect(groups.filter((group) => group.group === 'List one')).toHaveLength(2);
  });

  it('with no factors, returns no groups', () => {
    const input: never[] = [];

    const groups = groupRiskFactors(input);

    expect(groups).toEqual([]);
  });

  it('with a factor counted in no other group, keeps every factor in the total count', () => {
    const input = FACTORS;

    const total = groupRiskFactors(input).reduce((sum, group) => sum + group.count, 0);

    expect(total).toBe(FACTORS.length);
  });
});

describe('formatWeight', () => {
  it.each([
    [0.904, '90%'],
    [1, '100%'],
    [0, '0%'],
  ])('with %s, returns %s', (weight, expected) => {
    const input = weight;

    const text = formatWeight(input);

    expect(text).toBe(expected);
  });
});

describe('weightWidth', () => {
  it.each([
    [-0.5, '0%'],
    [0.25, '25%'],
    [19.54, '100%'],
  ])('with %s, returns the clamped width %s', (weight, expected) => {
    const input = weight;

    const width = weightWidth(input);

    expect(width).toBe(expected);
  });
});

describe('scoreWidth', () => {
  it('with a zero maximum, returns 0%', () => {
    const maxScore = 0;

    const width = scoreWidth(85, maxScore);

    expect(width).toBe('0%');
  });

  it('with 85 of 100, returns 85%', () => {
    const score = 85;

    const width = scoreWidth(score, 100);

    expect(width).toBe('85%');
  });
});

describe('bandIndexOf', () => {
  it.each([
    [0, 0],
    [24, 0],
    [25, 1],
    [85, 3],
    [100, 3],
    [140, 3],
    [-5, 0],
  ])('with score %s of 100 on four bands, returns band %s', (score, expected) => {
    const input = score;

    const index = bandIndexOf(input, 100, 4);

    expect(index).toBe(expected);
  });

  it('with no bands, returns -1', () => {
    const bandCount = 0;

    const index = bandIndexOf(50, 100, bandCount);

    expect(index).toBe(-1);
  });
});

describe('visibleGroups', () => {
  it('when collapsed, returns the first limit groups', () => {
    const groups = groupRiskFactors(FACTORS);

    const shown = visibleGroups(groups, false, 2);

    expect(shown).toHaveLength(2);
  });

  it('when expanded, returns every group', () => {
    const groups = groupRiskFactors(FACTORS);

    const shown = visibleGroups(groups, true, 2);

    expect(shown).toHaveLength(3);
  });
});
