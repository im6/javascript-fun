import * as cheerio from 'cheerio';
import * as groupBy from 'lodash.groupby';
import * as orderBy from 'lodash.orderby';
import { GitParseResult, GitSchema } from './interface';
import { format, parseISO, differenceInMonths } from 'date-fns';

export const groupSite = (data, grp) => {
  const grpRef = grp.reduce((acc, cur) => {
    const grpJson = JSON.parse(JSON.stringify(cur));
    acc.set(cur.id, grpJson);
    return acc;
  }, new Map());
  const result = groupBy(data, 'category');
  const result2 = Object.keys(result).map((i) => {
    const obj = grpRef.get(parseInt(i, 10));
    obj.list = result[i];
    obj.anchorId = obj.name.replace(/\W+/g, '-');
    return obj;
  });
  return result2;
};

export const groupGithub = (data, cateMap) => {
  const data1 = orderBy(data, ['star'], ['desc']);
  const data2 = groupBy(data1, 'category');
  const data3 = Object.keys(data2);
  const result = data3.map((k) => {
    const v = data2[k];
    const newItem = cateMap.get(parseInt(k, 10));
    newItem.list = v;
    newItem.anchorId = newItem.name.replace(/\W+/g, '-');
    if (newItem.icon) {
      newItem.list.forEach((v1, k1) => {
        if (!v1.img) {
          newItem.list[k1].img = newItem.icon;
        }
      });
    }
    return newItem;
  });
  return orderBy(result, ['page', 'sort']);
};

export const generateCateMap = (data) =>
  data.reduce((accumulator, currentValue) => {
    accumulator.set(currentValue.id, currentValue);
    return accumulator;
  }, new Map());

export const extractEmbeddedCommitDate = ($: cheerio.CheerioAPI): string => {
  const scripts = $('script')
    .map((_, script) => $(script).html())
    .get()
    .join('\n');
  const head = scripts.match(/\bcurrentOid"?\s*:\s*"([a-f0-9]{40})"/);
  if (!head) return '';

  // Match the selected branch's commit, rather than a per-file commit date.
  // Read the serialized values without executing the embedded JavaScript.
  const commit = scripts.match(
    new RegExp(
      `\\boid"?\\s*:\\s*"${head[1]}"\\s*,\\s*"?url"?\\s*:\\s*"[^"\\n]*/commit/${head[1]}"\\s*,\\s*"?date"?\\s*:\\s*"([^"]+)"`
    )
  );
  if (!commit || Number.isNaN(parseISO(commit[1]).getTime())) return '';

  return commit[1];
};

const extractGithubStars = (
  $: cheerio.CheerioAPI
): Pick<GitParseResult, 'star' | 'formattedStarNum'> => {
  let star = -1;
  let formattedStarNum = '';

  const starCounter = $(
    '[data-testid="star-button"] [data-component="CounterLabel"]'
  ).first();
  const starElems = $('span.Counter.js-social-count');
  if (starCounter.length > 0) {
    formattedStarNum = starCounter.text().trim();
    const count = formattedStarNum.replace(/,/g, '');
    const match = count.match(/^(\d+(?:\.\d+)?)\s*([km])?$/i);
    if (match) {
      const suffix = (match[2] || '').toLowerCase();
      const multiplier = suffix === 'k' ? 1000 : suffix === 'm' ? 1000000 : 1;
      star = Math.round(parseFloat(match[1]) * multiplier);
    }
  } else if (starElems.length > 0) {
    formattedStarNum = starElems.first().text().trim();
    const starElem = starElems[0];
    const numLabel = starElem.attribs['aria-label'];
    const numStr = numLabel.split(' ')[0];
    star = parseInt(numStr, 10);
  }

  return { star, formattedStarNum };
};

const extractGithubLastUpdate = ($: cheerio.CheerioAPI): string =>
  $('[data-testid="latest-commit-details"] relative-time[datetime]')
    .first()
    .attr('datetime') ||
  extractEmbeddedCommitDate($) ||
  $('relative-time[datetime]').first().attr('datetime') ||
  '';

export const parseExtractGithub = (body: string): GitParseResult => {
  const $ = cheerio.load(body);

  return {
    ...extractGithubStars($),
    lastUpdate: extractGithubLastUpdate($),
  };
};

export const mergeResult = (
  v: GitSchema,
  parseResult: GitParseResult
): GitSchema => {
  const { star, formattedStarNum, lastUpdate } = parseResult;
  const parsedDate = parseISO(lastUpdate);
  const diff = differenceInMonths(new Date(), parsedDate);
  /* istanbul ignore next */
  const inactiveDate = diff > 6 ? format(parsedDate, 'MMM d, yyyy') : '';
  return {
    ...v,
    star,
    formattedStarNum,
    inactiveDate,
    name: v.name || v.github.split('/')[1],
  };
};
