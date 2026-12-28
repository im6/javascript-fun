import { watch } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import type { BunPlugin } from 'bun';
import tailwind from '@tailwindcss/postcss';
import postcss from 'postcss';

const development = Bun.argv.includes('--watch');
const outdir = development ? 'local/public' : 'dist/public';
const tailwindPath = resolve('src/client/tailwind.css');
const tailwindProcessor = postcss([tailwind({ optimize: { minify: false } })]);

async function buildClient() {
  const { css } = await tailwindProcessor.process(
    await Bun.file(tailwindPath).text(),
    { from: tailwindPath }
  );
  const tailwindPlugin: BunPlugin = {
    name: 'tailwind-postcss',
    setup(build) {
      build.onLoad({ filter: /[\\/]tailwind\.css$/ }, () => ({
        contents: css,
        loader: 'css',
      }));
    },
  };

  // The renderer expects a stylesheet named after each entry point.
  const bundles = await Promise.all(
    ['main', 'site'].map((entry) =>
      Bun.build({
        entrypoints: [`./src/client/${entry}.ts`],
        target: 'browser',
        format: 'iife',
        development,
        minify: !development,
        sourcemap: development ? 'inline' : 'none',
        plugins: [tailwindPlugin],
      })
    )
  );

  await Promise.all(
    bundles.flatMap(({ outputs }) =>
      outputs.map((file) => Bun.write(join(outdir, file.path), file))
    )
  );
  console.log(`Built browser assets in ${outdir}`);
}

if (development) {
  const rebuildClient = () => buildClient().catch(console.error);
  await rebuildClient();
  // Tailwind also scans templates that the client entry points do not import.
  for await (const _change of watch('src', { recursive: true })) {
    await rebuildClient();
  }
} else {
  await buildClient();
}
