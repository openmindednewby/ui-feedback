import { render, screen } from '@testing-library/react';

import { ConfirmDialog } from '../ConfirmDialog/ConfirmDialog';
import { FeedbackUiProvider, useFeedbackUi } from '../context/FeedbackUiContext';
import { EmptyListState } from '../EmptyListState/EmptyListState';
import type { ThemeCorners } from './themeLook';

const RADII: ThemeCorners = { card: 20, control: 999 };
const Themed = ({ radii, children }: { radii?: ThemeCorners; children: React.ReactNode }): React.ReactElement => {
  const { t, theme } = useFeedbackUi();
  return <FeedbackUiProvider t={t} theme={{ ...theme, radii }}>{children}</FeedbackUiProvider>;
};
const cornerOf = (element: Element | null): string => getComputedStyle(element as Element).borderTopLeftRadius;

describe('ConfirmDialog theme corners', () => {
  it.each([
    [undefined, ['12px', '6px', '6px']],
    [RADII, ['20px', '999px', '999px']],
  ])('with theme corners %j, draws dialog and buttons at %j', (radii, expected) => {
    render(<Themed radii={radii}><ConfirmDialog visible message="Sure?" title="Remove" onCancel={() => undefined} onConfirm={() => undefined} /></Themed>);

    const corners = [screen.getByText('Remove').parentElement, ...screen.getAllByRole('button')].map(cornerOf);

    expect(corners).toEqual(expected);
  });
});

describe('EmptyListState theme corners', () => {
  it.each([
    [undefined, '8px'],
    [RADII, '999px'],
  ])('with theme corners %j, draws the button at %s', (radii, expected) => {
    render(<Themed radii={radii}><EmptyListState ctaHintKey="hint" ctaRoute="/new" ctaTextKey="add" messageKey="none" testID="empty" /></Themed>);

    const corner = cornerOf(screen.getByRole('button'));

    expect(corner).toBe(expected);
  });
});
