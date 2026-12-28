# JavaScript.Fun ![cicd](https://github.com/im6/javascript-fun/actions/workflows/ci.yml/badge.svg)

Source code to generate [www.javascript.fun](https://www.javascript.fun/)

## Highlight

- Highly tailored and customized project to render static webpage
- Crawler to collect dynamic online data
- Admin capability with `cli` interface

## How to start

```sh
bun install
bun run build:dynamodb-observables
```

Use the Bun version in `package.json` and run these commands from the repository root. The library build writes the CommonJS entry point and TypeScript declarations to `packages/dynamodb-observables/dist/` for the crawler and database sync workspaces.
