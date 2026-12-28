/** @vitest-environment jsdom */
import { render } from '@testing-library/react';
import { describe, expect, test } from 'bun:test';
import GitPage from './index';

describe('render properly', () => {
  test('render correct', () => {
    const src = [
      {
        id: '1',
        name: 'grp1',
        anchorId: 'hello',
        list: [
          {
            name: 'vue',
            github: '/vue',
            desc: 'vue desc',
            img: 'vue.svg',
            imgSrc: '/',
            star: 37500,
            formattedStarNum: '37.5k',
          },
          {
            name: 'react',
            github: '/react',
            desc: 'vue desc',
            imgSrc: '/',
            star: 41,
            formattedStarNum: '41',
          },
        ],
      },
      {
        id: '2',
        name: 'grp2',
        anchorId: 'hello2',
        list: [],
      },
    ];
    const { getByText, getByRole, rerender } = render(
      <GitPage
        nonLazyImgIndex={-1}
        githubUrl="github.com"
        iconCdnUrl="aws.com"
        source={src}
        adSenseClient="abc"
        adSenseUnits={['1', '2', '3']}
        adPositions={[0]}
      />
    );
    rerender(
      <GitPage
        nonLazyImgIndex={1}
        githubUrl="github.com"
        iconCdnUrl="aws.com"
        source={src}
        adSenseClient="abc"
        adSenseUnits={['1', '2', '3']}
        adPositions={[0]}
      />
    );

    expect(getByText(src[0].name)).toBeTruthy();
    expect(
      getByRole('link', { name: '37.5k stars in Github' }).textContent
    ).toContain('37.5k');
  });
});
