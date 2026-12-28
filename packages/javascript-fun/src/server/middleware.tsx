import fs from 'fs';
import path from 'path';
import { PassThrough, Readable } from 'stream';
import { renderToPipeableStream } from 'react-dom/server';
import { githubUrl, gitJsonPath, siteJsonPath } from 'app-constant';

import AppContainer from '../components/AppContainer';
import GitPage from '../pages/GitPage';
import LinkPage from '../pages/LinkPage';
import { GitGroupSchema, LinkGroupSchema } from '../typings/interface';

import {
  nonLazyImg,
  iconCdnUrl,
  topNavDict,
  adSenseUnits,
  adSenseClient,
} from '../config';

const renderPage = (html: JSX.Element) =>
  new Promise<Response>((resolve, reject) => {
    const { pipe } = renderToPipeableStream(html, {
      onAllReady() {
        const headers = { 'Content-Type': 'text/html; charset=utf-8' };
        const output = new PassThrough();
        // Node's stream types and the Web Response types describe the same stream.
        const body = Readable.toWeb(output) as unknown as ReadableStream;
        resolve(new Response(body, { headers }));
        pipe(output);
      },
      onShellError: reject,
    });
  });

export const linkMd = (url: string) => {
  const rawdata = fs.readFileSync(
    path.resolve(process.cwd(), '../../', siteJsonPath)
  );
  const siteSource = JSON.parse(rawdata.toString()) as LinkGroupSchema[];
  const htmlDOM = (
    <AppContainer
      url={url}
      lastBuildDate={`${new Date().toLocaleString()} EST`}
    >
      <LinkPage
        source={siteSource}
        iconCdnUrl={iconCdnUrl}
        adSenseUnits={adSenseUnits}
        adSenseClient={adSenseClient}
        adPositions={topNavDict['/site/'].adPositions}
      />
    </AppContainer>
  );
  return renderPage(htmlDOM);
};

export const gitMd = (url: string) => {
  const rawdata = fs.readFileSync(
    path.resolve(process.cwd(), '../../', gitJsonPath)
  );
  const gitSource = JSON.parse(rawdata.toString()) as GitGroupSchema[];
  const htmlDOM = (
    <AppContainer
      url={url}
      lastBuildDate={`${new Date().toLocaleString()} EST`}
    >
      <GitPage
        nonLazyImgIndex={nonLazyImg}
        source={gitSource.filter((v) => v.page === topNavDict[url].page)}
        githubUrl={githubUrl}
        iconCdnUrl={iconCdnUrl}
        adSenseUnits={adSenseUnits}
        adSenseClient={adSenseClient}
        adPositions={topNavDict[url].adPositions}
      />
    </AppContainer>
  );
  return renderPage(htmlDOM);
};
