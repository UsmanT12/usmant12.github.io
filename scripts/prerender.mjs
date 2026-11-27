import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

// Render the same React components at build time; no production server needed.
const server = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: 'custom',
});

try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  const htmlPath = resolve('dist/index.html');
  const template = await readFile(htmlPath, 'utf8');
  const markup = renderToString(createElement(App));
  if (!template.includes('<div id="root"></div>')) {
    throw new Error('Could not find the React root in the production HTML.');
  }
  await writeFile(htmlPath, template.replace('<div id="root"></div>', `<div id="root">${markup}</div>`));

  // Preserve bookmarks from the previous multi-page portfolio without keeping
  // duplicate HTML content or the old blog-rendering code in the source tree.
  const redirects = {
    'portfolio.html': '#projects',
    'resume.html': '#experience',
    'contact.html': '#contact',
    'blog.html': '#projects',
    'blogs/blockchain-excursion.html': '#projects',
    'blogs/base-transaction-visualizer.html': '#projects',
    'blogs/base-defi-leaderboard.html': '#projects',
    'blogs/base-yield-dashboard.html': '#projects',
    'blogs/understanding-typescript.html': '#projects',
    'blogs/why-json-matters.html': '#projects',
  };
  for (const [path, anchor] of Object.entries(redirects)) {
    const target = `/${anchor}`;
    const output = resolve('dist', path);
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${target}"><title>Usman Tahir — Portfolio</title></head><body><p>This page has moved to my <a href="${target}">personal portfolio</a>.</p></body></html>\n`);
  }
  console.log('Pre-rendered portfolio and generated legacy page redirects.');
} finally {
  await server.close();
}
