/** @vitest-environment jsdom */
import { render } from '@testing-library/react';
import { describe, expect, test } from 'bun:test';
import Sidebar from '.';

describe('render properly', () => {
  test('render correct', () => {
    const word = 'hello';
    const { getByText } = render(<Sidebar defaultType={word} />);
    expect(getByText(word)).toBeTruthy();
  });
});
