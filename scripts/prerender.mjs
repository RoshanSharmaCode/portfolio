import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';

const outputPath = resolve('dist/index.html');
const vite = await createServer({
  appType: 'custom',
  server: { middlewareMode: true },
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx');
  const renderedApp = renderToString(createElement(App));
  const html = await readFile(outputPath, 'utf8');
  const emptyRoot = '<div id="root"></div>';

  if (!html.includes(emptyRoot)) {
    throw new Error('Expected the Vite root mount point in dist/index.html.');
  }

  await writeFile(outputPath, html.replace(emptyRoot, `<div id="root">${renderedApp}</div>`), 'utf8');
  console.log('Pre-rendered the portfolio content into dist/index.html.');
} finally {
  await vite.close();
}
