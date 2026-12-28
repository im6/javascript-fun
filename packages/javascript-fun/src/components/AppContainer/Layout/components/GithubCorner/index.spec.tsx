/** @vitest-environment jsdom */
import { render } from '@testing-library/react';
import { describe, expect, test } from 'bun:test';
import GithubCorner from '.';

describe('render properly', () => {
  test('render correct', () => {
    const url = 'www.github.com';
    const { queryAllByTitle } = render(<GithubCorner url={url} />);
    expect(queryAllByTitle('View source code')).toHaveLength(2);
  });
});
