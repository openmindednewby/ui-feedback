import { render, screen } from '@testing-library/react';

import { FeedbackUiProvider, type FeedbackTheme } from '../context/FeedbackUiContext';
import { ThresholdMeter, type ThresholdMeterProps } from './ThresholdMeter';

const SUCCESS = 'rgb(0, 136, 0)';
const ERROR = 'rgb(170, 0, 0)';
const PRIMARY = 'rgb(0, 0, 170)';

const base: FeedbackTheme = {
  colors: {
    background: '#ffffff',
    surface: '#f0f0f0',
    surfaceElevated: '#fafafa',
    text: '#101010',
    textSecondary: '#505050',
    border: '#c0c0c0',
  },
  palette: { primary: { '500': '#0000aa' } },
  semantic: { error: { '500': '#aa0000' } },
};
const withSuccess: FeedbackTheme = { ...base, semantic: { ...base.semantic, success: { '500': '#008800' } } };

function renderMeter(overrides: Partial<ThresholdMeterProps>, theme: FeedbackTheme = withSuccess): void {
  render(
    <FeedbackUiProvider theme={theme} t={(key) => key}>
      <ThresholdMeter accessibilityHint="Score against the pass line" label="Similarity" testID="meter" threshold={0.8} value={0.5} valueText="text" {...overrides} />
    </FeedbackUiProvider>,
  );
}

function fillColour(): string {
  return screen.getByTestId('meter-fill').style.backgroundColor;
}

describe('ThresholdMeter', () => {
  it('with a value exactly on the threshold, fills in the success tone', () => {
    const value = 0.8;

    renderMeter({ value });

    expect(fillColour()).toBe(SUCCESS);
  });

  it('with a value just under the threshold, fills in the error tone', () => {
    const value = 0.79;

    renderMeter({ value });

    expect(fillColour()).toBe(ERROR);
  });

  it('with lowerPasses and a value just over the threshold, fills in the error tone', () => {
    const value = 0.81;

    renderMeter({ lowerPasses: true, value });

    expect(fillColour()).toBe(ERROR);
  });

  it('with lowerPasses and a value under the threshold, fills in the success tone', () => {
    const value = 0.2;

    renderMeter({ lowerPasses: true, value });

    expect(fillColour()).toBe(SUCCESS);
  });

  it('with a passing value under a theme without a success scale, falls back to the primary tone', () => {
    const value = 0.9;

    renderMeter({ value }, base);

    expect(fillColour()).toBe(PRIMARY);
  });

  it('with a value of 42 out of 100 and a threshold of 70, sizes the fill to 42% and places the mark at 70%', () => {
    const props = { max: 100, threshold: 70, value: 42 };

    renderMeter(props);

    expect([screen.getByTestId('meter-fill').style.width, screen.getByTestId('meter-threshold').style.left]).toEqual(['42%', '70%']);
  });

  it('with a value above max, caps the fill at 100%', () => {
    const value = 1.5;

    renderMeter({ value });

    expect(screen.getByTestId('meter-fill').style.width).toBe('100%');
  });

  it('with a label and value text, exposes a meter with both to assistive tech', () => {
    const props = { label: 'Similarity', max: 1, value: 0.61, valueText: '61% (pass 80%)' };

    renderMeter(props);

    const meter = screen.getByRole('meter');
    expect([meter.getAttribute('aria-label'), meter.getAttribute('aria-valuemax'), meter.getAttribute('aria-valuetext')]).toEqual(['Similarity', '1', '61% (pass 80%)']);
  });
});
