import { describe, expect, test } from 'bun:test';
import * as cheerio from 'cheerio';
import {
  groupSite,
  groupGithub,
  generateCateMap,
  extractEmbeddedCommitDate,
  parseExtractGithub,
  mergeResult,
} from './helper';

import { cateMock, siteMock, githubMock } from './mockData';

const embeddedGithubHtml = `
  <script data-tsr-stream-part="">
    ($R => $R[0] = {
      refInfo: $R[1] = {
        currentOid: "26171d33853460066fb866e4c72a5b2d3b758e2a"
      },
      fileCommit: $R[2] = {
        oid: "4586fed68b36e4fd26b7004d30431224605d2cdc",
        url: "/Polymer/polymer/commit/4586fed68b36e4fd26b7004d30431224605d2cdc",
        date: "2025-01-01T00:00:00.000Z"
      },
      state: $R[688] = {
        data: $R[689] = {
          oid: "26171d33853460066fb866e4c72a5b2d3b758e2a",
          url: "/Polymer/polymer/commit/26171d33853460066fb866e4c72a5b2d3b758e2a",
          date: "2024-10-07T16:00:43.000-07:00"
        }
      },
      queryKey: ["code-view", "codeViewRepoRoute", "/:owner/:repo", "latestCommit"]
    })($R["tsr"])
  </script>
`;

describe('test packages/crawler helper', () => {
  test('generateCateMap', () => {
    const res = generateCateMap(cateMock);
    expect(res.size).toEqual(3);
  });

  test('groupSite func', () => {
    const res = groupSite(siteMock, cateMock);
    expect(res[0].list).toHaveLength(
      siteMock.filter((v) => v.category === 1).length
    );
  });

  test('groupGithub func', () => {
    const res = groupGithub(githubMock, generateCateMap(cateMock));
    expect(res[0].icon).toBe('jquery.svg');
    expect(res[0].list).toHaveLength(
      githubMock.filter((v) => v.category === 2).length
    );
  });
  test('parseExtractGithub func', () => {
    const num = 75422;
    const lastISO = '2022-07-24T14:25:13Z';
    expect(
      parseExtractGithub(
        `<div><span class="Counter social-count js-social-count" href="/angular/angular/stargazers" aria-label="${num} users starred this repository">75.4k</span><relative-time datetime="${lastISO}">43 minutes ago</relative-time>
        </div>`
      )
    ).toEqual({
      star: num,
      formattedStarNum: '75.4k',
      lastUpdate: lastISO,
    });
    expect(
      parseExtractGithub(
        `<div><a href="/angular/angular/stargazers" aria-label="${num} users starred this repository">75.4k</a></div>`
      )
    ).toEqual({
      star: -1,
      formattedStarNum: '',
      lastUpdate: '',
    });
  });

  test.each([
    ['37.5k', 37500],
    ['64.7k', 64700],
    [' 1.2K ', 1200],
    ['1.5m', 1500000],
    ['1,234', 1234],
    ['647', 647],
    ['0', 0],
    ['', -1],
    ['unknown', -1],
  ])('parseExtractGithub parses the new star counter %s', (count, star) => {
    expect(
      parseExtractGithub(`
        <span data-component="CounterLabel">999</span>
        <button data-testid="star-button" aria-label="Star withastro/astro">
          <span data-component="text">
            <span>Star</span>
            <span aria-hidden="true" data-component="CounterLabel">
              <span>${count}</span>
            </span>
            <span class="prc-VisuallyHidden-VisuallyHidden-Q0qSB">
              &nbsp;(<span>${count}</span>)
            </span>
          </span>
        </button>
        <button data-testid="star-dropdown-button">Star lists</button>
      `)
    ).toEqual({ star, formattedStarNum: count.trim(), lastUpdate: '' });
  });

  test.each([
    '',
    '<relative-time datetime="2020-01-01T00:00:00Z">Jan 1, 2020</relative-time>',
    '<relative-time>Unknown date</relative-time>',
  ])(
    'parseExtractGithub reads the latest commit date after %s',
    (otherTime) => {
      expect(
        parseExtractGithub(`
        ${otherTime}
        <div class="d-flex flex-shrink-0 gap-2">
          <div data-testid="latest-commit-details" class="d-none d-sm-flex flex-items-center">
            <span class="d-flex flex-nowrap fgColor-muted f6">
              <a aria-label="Commit 26171d3" href="/Polymer/polymer/commit/26171d33853460066fb866e4c72a5b2d3b758e2a">26171d3</a>
              &nbsp;·&nbsp;
              <relative-time data-component="RelativeTime" tense="past" datetime="2024-10-07T23:00:43.000Z" title="Oct 7, 2024, 7:00 PM EDT">Oct 7, 2024</relative-time>
            </span>
          </div>
        </div>
      `)
      ).toEqual({
        star: -1,
        formattedStarNum: '',
        lastUpdate: '2024-10-07T23:00:43.000Z',
      });
    }
  );

  test('parseExtractGithub skips legacy relative-time elements without datetime', () => {
    expect(
      parseExtractGithub(`
        <relative-time>Unknown date</relative-time>
        <relative-time datetime="2024-10-07T23:00:43.000Z">Oct 7, 2024</relative-time>
      `)
    ).toEqual({
      star: -1,
      formattedStarNum: '',
      lastUpdate: '2024-10-07T23:00:43.000Z',
    });
    expect(
      parseExtractGithub('<relative-time>Unknown date</relative-time>')
    ).toEqual({ star: -1, formattedStarNum: '', lastUpdate: '' });
  });

  test.each([embeddedGithubHtml, embeddedGithubHtml.replace(/\s+/g, ' ')])(
    'extractEmbeddedCommitDate matches the branch head in hydration scripts',
    (html) => {
      expect(extractEmbeddedCommitDate(cheerio.load(html))).toBe(
        '2024-10-07T16:00:43.000-07:00'
      );
    }
  );

  test('extractEmbeddedCommitDate supports quoted JSON keys', () => {
    const html = `<script type="application/json">${JSON.stringify({
      currentOid: '26171d33853460066fb866e4c72a5b2d3b758e2a',
      commit: {
        oid: '26171d33853460066fb866e4c72a5b2d3b758e2a',
        url: '/Polymer/polymer/commit/26171d33853460066fb866e4c72a5b2d3b758e2a',
        date: '2024-10-07T16:00:43.000-07:00',
      },
    })}</script>`;
    expect(extractEmbeddedCommitDate(cheerio.load(html))).toBe(
      '2024-10-07T16:00:43.000-07:00'
    );
  });

  test.each([
    '',
    embeddedGithubHtml.replace(/currentOid/g, 'missingOid'),
    embeddedGithubHtml.replace(/\boid:/g, 'missingOid:'),
    embeddedGithubHtml.replace('2024-10-07T16:00:43.000-07:00', 'invalid'),
    embeddedGithubHtml.replace(/<\/?script[^>]*>/g, ''),
  ])(
    'extractEmbeddedCommitDate ignores missing or invalid script data',
    (html) => {
      expect(extractEmbeddedCommitDate(cheerio.load(html))).toBe('');
    }
  );

  test('parseExtractGithub prefers embedded commit data over unrelated times', () => {
    expect(
      parseExtractGithub(`
        <relative-time datetime="2020-01-01T00:00:00Z"></relative-time>
        ${embeddedGithubHtml}
      `)
    ).toEqual({
      star: -1,
      formattedStarNum: '',
      lastUpdate: '2024-10-07T16:00:43.000-07:00',
    });
  });

  test('parseExtractGithub prefers the rendered latest commit over script data', () => {
    expect(
      parseExtractGithub(`
        ${embeddedGithubHtml}
        <div data-testid="latest-commit-details">
          <relative-time datetime="2024-10-07T23:00:43.000Z"></relative-time>
        </div>
      `)
    ).toEqual({
      star: -1,
      formattedStarNum: '',
      lastUpdate: '2024-10-07T23:00:43.000Z',
    });
  });

  test('mergeResult', () => {
    const parseRes = {
      star: 37500,
      formattedStarNum: '37.5k',
      lastUpdate: '2011-10-05T14:48:00.000Z',
    };
    const initObj = {
      name: '',
      github: 'jquery/jqeuery',
      category: 2,
      star: -1,
      formattedStarNum: '',
      inactiveDate: '2011-10-05T14:48:00.000Z',
    };
    const calc = mergeResult(initObj, parseRes);
    expect(calc).toEqual({
      name: 'jqeuery',
      github: initObj.github,
      category: initObj.category,
      star: parseRes.star,
      formattedStarNum: parseRes.formattedStarNum,
      inactiveDate: 'Oct 5, 2011',
    });
  });
});
