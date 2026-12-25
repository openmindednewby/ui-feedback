import { render, screen } from '@testing-library/react';

import { StatusCircle } from './StatusCircle';

const markOf = (): Record<string, string> => {
  const { backgroundColor, borderTopColor, borderTopLeftRadius, height } = getComputedStyle(screen.getByTestId('mark'));
  return { backgroundColor, borderTopColor, borderTopLeftRadius, height };
};

describe('StatusCircle fill and shape', () => {
  it('with neither, keeps the 18 px open ring', () => {
    render(<StatusCircle color="red" glyph="!" testID="mark" />);

    const mark = markOf();

    expect(mark).toEqual({ backgroundColor: 'rgba(0, 0, 0, 0)', borderTopColor: 'rgba(255,0,0,1.00)', borderTopLeftRadius: '9px', height: '18px' });
  });

  it('with a fill at 28 px, fills the circle and its edge', () => {
    render(<StatusCircle color="white" fill="brown" icon={<span />} size={28} testID="mark" />);

    const mark = markOf();

    expect(mark).toEqual({ backgroundColor: 'rgb(165, 42, 42)', borderTopColor: 'rgba(165,42,42,1.00)', borderTopLeftRadius: '14px', height: '28px' });
  });

  it('with the square shape, draws a 4 px corner', () => {
    render(<StatusCircle color="red" glyph="!" shape="square" size={28} testID="mark" />);

    const corner = markOf().borderTopLeftRadius;

    expect(corner).toBe('4px');
  });
});
