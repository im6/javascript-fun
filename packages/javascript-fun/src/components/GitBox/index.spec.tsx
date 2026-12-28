/** @vitest-environment jsdom */
import { render } from '@testing-library/react';
import { describe, expect, test } from 'bun:test';
import GitBox from '.';

describe('render properly', () => {
  test('render correct', () => {
    const name = 'cnn';
    const { getAllByText, getByRole } = render(
      <GitBox
        url="//www.cnn.com"
        name={name}
        img="news"
        formattedStarNum="37.5k"
        inactiveDate="Jun 22 2020"
      />
    );
    expect(getAllByText(name)).toHaveLength(1);
    const starLink = getByRole('link', { name: '37.5k stars in Github' });
    expect(starLink.textContent).toContain('37.5k');
    expect(starLink.textContent).not.toContain('37,500');
  });
});
