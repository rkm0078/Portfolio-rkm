import { build, context } from 'esbuild-preview';
import { mkdir, writeFile } from 'node:fs/promises';
import { initialThemeScript } from '../lib/initial-theme.js';

const watch = process.argv.includes('--watch');
const options = {
  entryPoints: ['local/client.jsx'],
  outfile: 'preview/portfolio.js',
  bundle: true,
  jsx: 'automatic',
  minify: !watch,
  define: { 'process.env.NODE_ENV': JSON.stringify(watch ? 'development' : 'production') },
};
await mkdir('preview', { recursive: true });
await writeFile('preview/index.html', `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Java backends, Android apps, and applied AI projects by Rishabh Mishra.">
  <title>Rishabh Mishra — Software Developer</title>
  <link rel="icon" href="/favicon.svg">
  <script>${initialThemeScript}</script>
  <link rel="stylesheet" href="/portfolio.css">
</head>
<body><div id="root"></div><script type="module" src="/portfolio.js"></script></body>
</html>`);

if (watch) {
  const compiler = await context(options);
  await compiler.rebuild();
  await compiler.watch();
  await import('./server.mjs');
  console.log('Watching source files. Refresh your browser after an edit.');
} else {
  await build(options);
  console.log('Built the portfolio in preview/.');
}
