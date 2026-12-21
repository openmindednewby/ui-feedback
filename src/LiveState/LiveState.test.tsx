import { fireEvent, render, screen } from '@testing-library/react';

import { ChangeHighlight } from './ChangeHighlight';
import { LiveIndicator } from './LiveIndicator';
import { LiveIndicatorVariant } from './LiveIndicatorVariant';
import { StatusDot } from './StatusDot';
import { StatusDotLook } from './StatusDotLook';
import { UpdatesPill } from './UpdatesPill';

describe('LiveIndicator', () => {
  it('while the channel reconnects, shows the offline word in the offline colour', () => {
    render(<LiveIndicator isLive={false} liveColor="rgb(1, 1, 1)" liveLabel="Live" offlineColor="rgb(2, 2, 2)" offlineLabel="Reconnecting" testID="live" />);

    const dot = getComputedStyle(screen.getByTestId('live-dot'));

    expect({ text: screen.getByTestId('live').textContent, color: dot.backgroundColor }).toEqual({ text: 'Reconnecting', color: 'rgb(2, 2, 2)' });
  });

  it('with the pill variant, renders 12 px text in a rounded row padded 8 px each side', () => {
    render(<LiveIndicator isLive liveColor="rgb(1, 1, 1)" liveLabel="Live" offlineColor="rgb(2, 2, 2)" offlineLabel="Reconnecting" pillBackground="rgb(3, 3, 3)" pillRadius="999px" testID="live" variant={LiveIndicatorVariant.Pill} />);

    const row = getComputedStyle(screen.getByTestId('live'));

    expect({ text: getComputedStyle(screen.getByTestId('live-label')).fontSize, radius: row.borderTopLeftRadius, left: row.paddingLeft, right: row.paddingRight, background: row.backgroundColor }).toEqual({ text: '12px', radius: '999px', left: '8px', right: '8px', background: 'rgb(3, 3, 3)' });
  });

  it('with no variant, keeps the plain look with no radius or padding', () => {
    render(<LiveIndicator isLive liveColor="rgb(1, 1, 1)" liveLabel="Live" offlineColor="rgb(2, 2, 2)" offlineLabel="Reconnecting" testID="live" />);

    const row = getComputedStyle(screen.getByTestId('live'));

    expect({ text: getComputedStyle(screen.getByTestId('live-label')).fontSize, radius: row.borderTopLeftRadius, left: row.paddingLeft }).toEqual({ text: '13px', radius: '', left: '0px' });
  });
});

describe('StatusDot', () => {
  it('when busy, marks the dot as running', () => {
    render(<StatusDot busy dotColor="rgb(1, 1, 1)" label="In progress" testID="dot" textColor="rgb(3, 3, 3)" />);

    const node = screen.getByTestId('dot');

    expect({ busy: node.getAttribute('data-busy'), text: node.textContent }).toEqual({ busy: 'yes', text: 'In progress' });
  });
});

describe('StatusDot look', () => {
  it('with the tight look, drops the 24 px floor and sets a 16.9 px line', () => {
    render(<StatusDot dotColor="rgb(1, 1, 1)" label="Live" look={StatusDotLook.Tight} testID="dot" textColor="rgb(3, 3, 3)" />);

    const row = screen.getByTestId('dot');

    expect({ floor: getComputedStyle(row).minHeight, line: getComputedStyle(screen.getByText('Live')).lineHeight }).toEqual({ floor: '0px', line: '16.9px' });
  });

  it('with no look, keeps the 24 px row floor', () => {
    render(<StatusDot dotColor="rgb(1, 1, 1)" label="Live" testID="dot" textColor="rgb(3, 3, 3)" />);

    const floor = getComputedStyle(screen.getByTestId('dot')).minHeight;

    expect(floor).toBe('24px');
  });
});

describe('UpdatesPill', () => {
  it('when pressed, calls onPress once', () => {
    const onPress = jest.fn();
    render(<UpdatesPill accessibilityHint="Scrolls to it" borderColor="rgb(1, 1, 1)" dotColor="rgb(1, 1, 1)" label="1 updated, show" testID="pill" textColor="rgb(1, 1, 1)" onPress={onPress} />);

    fireEvent.click(screen.getByTestId('pill'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('with any label, keeps a tap box of at least 44 by 44', () => {
    render(<UpdatesPill accessibilityHint="h" borderColor="rgb(1, 1, 1)" dotColor="rgb(1, 1, 1)" label="2 updated" testID="pill" textColor="rgb(1, 1, 1)" onPress={() => undefined} />);

    const box = getComputedStyle(screen.getByTestId('pill'));

    expect({ height: box.minHeight, width: box.minWidth }).toEqual({ height: '44px', width: '44px' });
  });
});

describe('ChangeHighlight', () => {
  it('when active, tints the content with the given colour', () => {
    render(<ChangeHighlight active color="rgb(9, 9, 9)" testID="hl"><span /></ChangeHighlight>);

    const box = getComputedStyle(screen.getByTestId('hl'));

    expect(box.backgroundColor).toBe('rgb(9, 9, 9)');
  });

  it('when not active, leaves the content untinted', () => {
    render(<ChangeHighlight active={false} color="rgb(9, 9, 9)" testID="hl"><span /></ChangeHighlight>);

    const node = screen.getByTestId('hl');

    expect({ tinted: getComputedStyle(node).backgroundColor === 'rgb(9, 9, 9)', flag: node.getAttribute('data-highlight') }).toEqual({ tinted: false, flag: 'off' });
  });
});
