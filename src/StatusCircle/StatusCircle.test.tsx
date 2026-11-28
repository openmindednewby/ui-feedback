import { render, screen } from '@testing-library/react';

import { StatusCircle } from './StatusCircle';

describe('StatusCircle', () => {
  it('with a size, draws a round ring of that diameter', () => {
    render(<StatusCircle color="rgb(1, 2, 3)" glyph="!" size={24} testID="mark" />);

    const ring = getComputedStyle(screen.getByTestId('mark'));

    expect({ width: ring.width, radius: ring.borderTopLeftRadius }).toEqual({ width: '24px', radius: '12px' });
  });
});
