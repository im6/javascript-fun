/** @vitest-environment jsdom */
import { render } from '@testing-library/react';
import { describe, expect, test } from 'bun:test';
import TopNav from '.';
import { topNavConfig } from '../../../../../config';

describe('render properly', () => {
  test('render correct', () => {
    const url = 'www.github.com';
    const { getByRole, getByLabelText, rerender } = render(
      <TopNav
        url={url}
        showDarkSwitch
        topNavConfig={topNavConfig.filter((v) => v.alt !== 'add')}
        iconCdnUrl="www.cdn.com"
      />
    );
    rerender(
      <TopNav url="/" topNavConfig={topNavConfig} iconCdnUrl="www.cdn.com" />
    );
    rerender(
      <TopNav
        url="/"
        topNavConfig={topNavConfig}
        iconCdnUrl="www.cdn.com"
        showGithubDiscuss
      />
    );
    expect(getByRole('group')).toBeTruthy();
    expect(getByLabelText('Front End').getAttribute('aria-current')).toBe(
      'page'
    );
  });
});
