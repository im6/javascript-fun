/** @vitest-environment jsdom */
import { render } from '@testing-library/react';
import { describe, expect, test } from 'bun:test';
import BackToTop from '.';

describe('render properly', () => {
  test('render correct', () => {
    const pageSpeedUrl = 'www.cnn.com';
    const { container } = render(<BackToTop iconCdnUrl={pageSpeedUrl} />);
    expect(container.querySelector('img')).toBeTruthy();
  });
});
