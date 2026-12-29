const ProgressBar = require('progress');
const { githubUrl } = require('app-constant');
import {
  of,
  defer,
  from,
  forkJoin,
  tap,
  map,
  delay,
  toArray,
  switchMap,
  concatMap,
  Observable,
  Subject,
  retry,
  catchError,
} from 'rxjs';

import { parseExtractGithub, mergeResult } from './helper';
import { GitSchema, GitParseResult } from './interface';
import { getCategory$, getGithub$, getSite$ } from 'dynamodb-observables';

const crawlerStepDelay = 800;
const retryAttempt = 3;
const { MY_COOKIE: Cookie } = process.env;

const category$ = new Subject<Record<string, unknown>[]>();
getCategory$().subscribe(category$);

export const getSiteData$ = () => forkJoin([category$, getSite$()]);

const getGithubPage$ = (subUrl: string) =>
  defer(() =>
    fetch(`${githubUrl}/${subUrl}`, {
      signal: AbortSignal.timeout(5000),
      headers: {
        ...(Cookie === undefined ? {} : { Cookie }),
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_11_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/80.0.3987.149 Safari/537.36',
      },
    }).then((res) => res.text())
  );

const getGithubList$ = () =>
  defer(() =>
    getGithub$().pipe(
      switchMap((rows) => {
        const bar = new ProgressBar('complete :gitIndex of :total: :gtnm', {
          total: rows.length,
        });
        return from(rows).pipe(
          concatMap((row, gitIndex) => {
            const entry = row as typeof row & GitSchema;
            return getGithubPage$(entry.github).pipe(
              tap(() => {
                bar.tick({ gitIndex: gitIndex + 1, gtnm: entry.github });
              }),
              retry(retryAttempt),
              map(parseExtractGithub),
              catchError((): Observable<GitParseResult> =>
                of({
                  star: -1,
                  formattedStarNum: '',
                  lastUpdate: '',
                })
              ),
              map((parseResult) => mergeResult(entry, parseResult)),
              tap(({ star, github }) => {
                if (star < 0) {
                  // eslint-disable-next-line no-console
                  console.log(`\n - failed on ${github}`);
                }
              }),
              delay(crawlerStepDelay)
            );
          }),
          toArray()
        );
      })
    )
  );

export const getGithubData$ = () => forkJoin([category$, getGithubList$()]);
