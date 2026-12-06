export interface RiskFactorItem {
  tag: string;
  group: string;
  detail?: string;
  weight: number;
}

export interface RiskFactorGroup {
  key: string;
  tag: string;
  group: string;
  count: number;
  details: readonly string[];
  topWeight: number;
}

export interface RiskBand {
  label: string;
  color: string;
}

export interface RiskBreakdownLabels {
  title: string;
  scoreCaption: string;
  outOf: string;
  heading: (count: number) => string;
  groupCount: (count: number) => string;
  showAll: (count: number) => string;
  showLess: string;
  toggleHint: string;
  empty: string;
  meter: string;
  meterHint: string;
  close: string;
  closeHint: string;
  method?: string;
  methodHint?: string;
}
