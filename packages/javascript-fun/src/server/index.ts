import handleRequest from './app';

const server = Bun.serve({
  port: Number(process.env.PORT || 3000),
  fetch: handleRequest,
});

// eslint-disable-next-line no-console
console.log(
  `app (mode: ${process.env.NODE_ENV}) is running on: http://localhost:${server.port}`
);
