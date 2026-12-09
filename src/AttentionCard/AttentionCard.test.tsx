import React from 'react';

import { render, screen } from '@testing-library/react';

import { FeedbackUiProvider, type FeedbackTheme } from '../context/FeedbackUiContext';
import { AttentionCard } from './AttentionCard';

const theme: FeedbackTheme = {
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

function renderThemed(node: React.ReactElement): void {
  render(<FeedbackUiProvider theme={theme} t={(key) => key}>{node}</FeedbackUiProvider>);
}

describe('AttentionCard', () => {
  it('with a heading and a status, puts the status in the head row beside the heading', () => {
    const status = <span data-testid="status">Review</span>;

    renderThemed(<AttentionCard heading="Case 12" message="One match needs a look." status={status} testID="card" title="Needs a person" />);

    const head = screen.getByTestId('card-head');
    expect([head.textContent, head.contains(screen.getByTestId('status'))]).toEqual(['Case 12Review', true]);
  });

  it('with a status but no heading, drops the head row and the status with it', () => {
    const status = <span data-testid="status">Review</span>;

    renderThemed(<AttentionCard message="All clear." status={status} testID="card" title="Needs a person" />);

    expect([screen.queryByTestId('card-head'), screen.queryByTestId('status')]).toEqual([null, null]);
  });

  it('with evidence and an action, renders them after the message in that order', () => {
    const evidence = <span data-testid="evidence">Score 0.61</span>;
    const action = <button data-testid="action" type="button">Open</button>;

    renderThemed(<AttentionCard action={action} evidence={evidence} message="Below the line." testID="card" title="Needs a person" />);

    const order = screen.getByTestId('card').textContent;
    expect(order).toBe('Needs a personBelow the line.Score 0.61Open');
  });

  it('under a theme, draws the card on the elevated surface with the theme border and the title as a header', () => {
    const title = 'Needs a person';

    renderThemed(<AttentionCard message="Below the line." testID="card" title={title} />);

    const card = screen.getByTestId('card');
    const header = screen.getByRole('heading');
    expect([card.style.backgroundColor, card.style.borderTopColor, header.textContent, header.style.color]).toEqual([
      'rgb(250, 250, 250)',
      'rgba(192,192,192,1.00)',
      title,
      'rgb(16, 16, 16)',
    ]);
  });

  it('under a theme, writes the message in the secondary text colour', () => {
    const message = 'Below the line.';

    renderThemed(<AttentionCard message={message} testID="card" title="Needs a person" />);

    expect(screen.getByText(message).style.color).toBe('rgb(80, 80, 80)');
  });
});
