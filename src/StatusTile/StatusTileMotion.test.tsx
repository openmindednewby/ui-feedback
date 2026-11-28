import { act, fireEvent, render, screen } from '@testing-library/react';

import { FeedbackUiProvider } from '../context/FeedbackUiContext';
import { STATUS_TILE_TEST_ID, StatusTile } from './StatusTile';

import type { FeedbackTheme } from '../context/FeedbackUiContext';

const theme: FeedbackTheme = {
  colors: { background: '#fff', surface: '#f7f7f7', surfaceElevated: '#fff', text: '#111', textSecondary: '#666', border: '#ddd' },
  palette: { primary: { '500': '#005f73' } },
  semantic: { error: { '500': '#ae2012' } },
};

function renderTile(testID?: string): HTMLElement {
  render(
    <FeedbackUiProvider t={(key) => key} theme={theme}>
      <StatusTile accessibilityHint="hint" accessibilityLabel="Face match: Failed" lines={['A run failed']} testID={testID} title="Face match" onPress={() => undefined} />
    </FeedbackUiProvider>,
  );
  return screen.getByTestId(testID ?? STATUS_TILE_TEST_ID);
}

describe('StatusTile motion', () => {
  it('at rest, has the 160 ms transition and no lift', () => {
    const tile = renderTile('tile');

    const style = window.getComputedStyle(tile);

    expect(style.transitionDuration).toBe('160ms');
    expect(style.transform).toBe('');
  });

  it('on hover, lifts the tile 2 px', () => {
    const tile = renderTile('tile');

    act(() => {
      fireEvent.mouseEnter(tile);
    });

    expect(window.getComputedStyle(tile).transform).toBe('translateY(-2px)');
  });

  it('on keyboard focus, draws the 2 px primary focus ring and lifts the tile', () => {
    const tile = renderTile('tile');

    act(() => {
      fireEvent.focus(tile);
    });

    const style = window.getComputedStyle(tile);
    expect(style.outlineWidth).toBe('2px');
    expect(style.transform).toBe('translateY(-2px)');
  });

  it('while pressed, settles the tile without lift', () => {
    const tile = renderTile('tile');

    act(() => {
      fireEvent.pointerDown(tile, { pointerType: 'mouse', button: 0, buttons: 1 });
      fireEvent.mouseDown(tile);
    });

    expect(window.getComputedStyle(tile).transform).toBe('');
  });

  it('with no testID, carries the stable status-tile id', () => {
    const tile = renderTile();

    const id = tile.getAttribute('data-testid');

    expect(id).toBe(STATUS_TILE_TEST_ID);
  });
});
