import type { TestStepState } from './TestStepState';
import type { TestTrackerLayout } from './TestTrackerLayout';

export interface TestTrackerStep {
  key: string;
  label: string;
  detail?: string;
  state: TestStepState;
}

export type TestStepStateLabels = Readonly<Record<TestStepState, string>>;

export interface TestTrackerProps {
  title: string;
  steps: readonly TestTrackerStep[];
  stateLabels: TestStepStateLabels;
  progressText?: string;
  layout?: TestTrackerLayout;
  preview?: React.ReactNode;
  footer?: React.ReactNode;
  testID?: string;
}

export interface TestTrackerSummary {
  done: number;
  total: number;
  currentIndex: number;
}
