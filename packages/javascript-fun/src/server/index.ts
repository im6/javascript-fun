import { join } from 'path';
import { Hono } from 'hono';
import { serveStatic } from '@hono/bun';
import { gitMd, linkMd } from './middleware';
import { renderOutputFolder, staticFolder } from '../config';

const app = new Hono({ strict: false });
const isDevelopment = process.env.NODE_ENV === 'development';

app.get(
  '/assets/*',
  serveStatic({
    root: join(staticFolder, 'public'),
    rewriteRequestPath: (pathname) => pathname.replace(/^\/assets\//, ''),
  })
);

if (isDevelopment) {
  app.get('/', () => gitMd('/'));
  app.get('/node', () => gitMd('/node/'));
  app.get('/library', () => gitMd('/library/'));
  app.get('/site', () => linkMd('/site/'));
} else {
  const staticPage = (page: string) =>
    serveStatic({ path: join(renderOutputFolder, page, 'index.html') });

  app.get('/', staticPage('/'));
  app.get('/node', staticPage('/node/'));
  app.get('/library', staticPage('/library/'));
  app.get('/site', staticPage('/site/'));
}

export default app;
