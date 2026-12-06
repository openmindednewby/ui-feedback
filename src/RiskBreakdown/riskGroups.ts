import type { RiskFactorItem, RiskFactorGroup } from './types';

const PERCENT = 100;

function keyOf(factor: RiskFactorItem): string {
  return `${factor.tag}|${factor.group}`;
}

function byStrongestFirst(a: RiskFactorGroup, b: RiskFactorGroup): number {
  return b.topWeight - a.topWeight || a.group.localeCompare(b.group) || a.tag.localeCompare(b.tag);
}

function addTo(group: RiskFactorGroup, factor: RiskFactorItem): RiskFactorGroup {
  const detail = factor.detail ?? '';
  const details = detail !== '' && !group.details.includes(detail) ? [...group.details, detail] : group.details;
  return { ...group, count: group.count + 1, details, topWeight: Math.max(group.topWeight, factor.weight) };
}

/** Folds factors that share a tag and group into one row, strongest weight kept, strongest first. */
export function groupRiskFactors(factors: readonly RiskFactorItem[]): RiskFactorGroup[] {
  const groups = new Map<string, RiskFactorGroup>();
  for (const factor of factors) {
    const key = keyOf(factor);
    const empty: RiskFactorGroup = { key, tag: factor.tag, group: factor.group, count: 0, details: [], topWeight: Number.NEGATIVE_INFINITY };
    groups.set(key, addTo(groups.get(key) ?? empty, factor));
  }
  return [...groups.values()].sort(byStrongestFirst);
}

/** A 0..1 weight as a whole percent, e.g. 0.904 to "90%". */
export function formatWeight(weight: number): string {
  return `${String(Math.round(weight * PERCENT))}%`;
}

/** A 0..1 weight as a clamped bar width. */
export function weightWidth(weight: number): `${number}%` {
  return `${Math.min(PERCENT, Math.max(0, weight * PERCENT))}%`;
}

/** Where a score sits on the meter as a clamped percent of the maximum. */
export function scoreWidth(score: number, maxScore: number): `${number}%` {
  return maxScore > 0 ? weightWidth(score / maxScore) : '0%';
}

/** The equal-width band a score falls in, the top band including the maximum. */
export function bandIndexOf(score: number, maxScore: number, bandCount: number): number {
  if (bandCount <= 0 || maxScore <= 0) return -1;
  const ratio = Math.min(1, Math.max(0, score / maxScore));
  return Math.min(bandCount - 1, Math.floor(ratio * bandCount));
}

/** The groups on screen: all when expanded, else the first `limit`. */
export function visibleGroups(groups: readonly RiskFactorGroup[], expanded: boolean, limit: number): readonly RiskFactorGroup[] {
  return expanded ? groups : groups.slice(0, limit);
}
