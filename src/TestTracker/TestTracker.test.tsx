import { render, screen } from '@testing-library/react';

import { FeedbackUiProvider } from '../context/FeedbackUiContext';
import { summarizeSteps } from './summarizeSteps';
import { TestStepState } from './TestStepState';
import { TestTracker } from './TestTracker';
import { TestTrackerLayout } from './TestTrackerLayout';

import type { FeedbackTheme } from '../context/FeedbackUiContext';
import type { TestTrackerStep } from './types';

const theme: FeedbackTheme = {
  colors: { background: '#fff', surface: '#f7f7f7', surfaceElevated: '#fff', text: '#111', textSecondary: '#666', border: '#ddd' },
  palette: { primary: { '500': '#005f73' } },
  semantic: { error: { '500': '#ae2012' } },
};
const stateLabels = { [TestStepState.Done]: 'Done', [TestStepState.Running]: 'Running', [TestStepState.Next]: 'Next' };
const steps: TestTrackerStep[] = [
  { key: 'consent', label: 'Consent', state: TestStepState.Done },
  { key: 'doc', label: 'ID document', detail: 'Specimen passport read', state: TestStepState.Done },
  { key: 'live', label: 'Liveness', state: TestStepState.Running },
  { key: 'aml', label: 'AML', state: TestStepState.Next },
];

function renderTracker(layout: TestTrackerLayout, preview?: React.ReactNode): void {
  render(
    <FeedbackUiProvider t={(key) => key} theme={theme}>
      <TestTracker layout={layout} preview={preview} progressText="2 of 4" stateLabels={stateLabels} steps={steps} testID="trk" title="Applicant steps" />
    </FeedbackUiProvider>,
  );
}

describe('summarizeSteps', () => {
  it('with a running step, counts done steps and points at the running one', () => {
    const result = summarizeSteps(steps);

    expect(result).toEqual({ done: 2, total: 4, currentIndex: 2 });
  });

  it('with no running step, points at the first waiting step', () => {
    const waiting = steps.map((step) => (step.state === TestStepState.Running ? { ...step, state: TestStepState.Next } : step));

    const result = summarizeSteps(waiting);

    expect(result.currentIndex).toBe(2);
  });

  it('with every step done, has no current step', () => {
    const done = steps.map((step) => ({ ...step, state: TestStepState.Done }));

    const result = summarizeSteps(done);

    expect(result).toEqual({ done: 4, total: 4, currentIndex: -1 });
  });
});

describe('TestTracker', () => {
  it('with the list layout, names each step with its state in words', () => {
    renderTracker(TestTrackerLayout.List);

    const live = screen.getByTestId('test-step-live');

    expect(live.getAttribute('aria-label')).toBe('Liveness: Running');
  });

  it('with the strip layout, renders the steps in the horizontal strip', () => {
    renderTracker(TestTrackerLayout.Strip);

    const strip = screen.getByTestId('trk-strip');

    expect(strip.querySelectorAll('[data-testid^="test-step-"]')).toHaveLength(steps.length);
  });

  it('with a preview, renders it beside the steps', () => {
    renderTracker(TestTrackerLayout.List, <span data-testid="phone" />);

    const phone = screen.queryByTestId('phone');

    expect(phone).not.toBeNull();
  });
});
