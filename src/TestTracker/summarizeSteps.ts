import { TestStepState } from './TestStepState';

import type { TestTrackerStep, TestTrackerSummary } from './types';

const NONE = -1;

/** Counts finished steps and finds the running step, or the first waiting one when none runs. */
export function summarizeSteps(steps: readonly TestTrackerStep[]): TestTrackerSummary {
  const done = steps.filter((step) => step.state === TestStepState.Done).length;
  const running = steps.findIndex((step) => step.state === TestStepState.Running);
  const currentIndex = running === NONE ? steps.findIndex((step) => step.state === TestStepState.Next) : running;
  return { done, total: steps.length, currentIndex };
}
