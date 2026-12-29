import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import test from 'node:test';

const html = await readFile('dist/index.html', 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);

test('the built site contains readable portfolio content before JavaScript runs', () => {
  assert.match(html, /Hi, I’m Usman Tahir/);
  for (const section of ['about', 'projects', 'experience', 'research', 'education', 'contact']) {
    assert.ok(ids.includes(section), `Missing ${section} section`);
  }
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert.equal(ids.length, new Set(ids).size, 'Duplicate element IDs');
  assert.doesNotMatch(html, /MILESTONE2|Bootcamp Milestone|Hack4Impact Cal Poly Starter Pack/);
});

test('navigation, project links, and local files all have real destinations', async () => {
  for (const [, href] of html.matchAll(/\bhref="([^"]+)"/g)) {
    if (href.startsWith('#')) {
      assert.ok(ids.includes(href.slice(1)), `Unresolved anchor ${href}`);
    } else if (href.startsWith('/')) {
      const [path] = href.split('?');
      assert.ok((await stat(resolve('dist', path.slice(1)))).isFile(), `Missing file ${href}`);
    } else {
      assert.ok(['https:', 'mailto:'].includes(new URL(href).protocol), `Unexpected link ${href}`);
    }
  }
  for (const [, src] of html.matchAll(/\bsrc="([^"]+)"/g)) {
    const [path] = src.split('?');
    assert.ok((await stat(resolve('dist', path.slice(1)))).isFile(), `Missing asset ${src}`);
  }
});

test('the portrait URL changes when the published image changes', async () => {
  const portrait = await readFile('dist/portrait.jpg');
  const version = createHash('sha256').update(portrait).digest('hex').slice(0, 12);
  assert.ok(html.includes(`<img class="portrait" src="/portrait.jpg?v=${version}"`));
});

test('the current resume is shipped as a PDF and offered for download', async () => {
  const pdf = await readFile('dist/resume/Usman_Tahir_FA26.pdf');
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
  assert.ok(pdf.length > 1000);
  assert.match(html, /href="\/resume\/Usman_Tahir_FA26.pdf" download/);
  assert.match(html, /May 2027/);
  assert.match(html, /Oct 2026 — Present/);
});

test('previous page URLs lead to valid sections of the new portfolio', async () => {
  for (const page of ['portfolio.html', 'resume.html', 'contact.html', 'blog.html', 'blogs/blockchain-excursion.html', 'blogs/base-transaction-visualizer.html', 'blogs/base-defi-leaderboard.html', 'blogs/base-yield-dashboard.html', 'blogs/understanding-typescript.html', 'blogs/why-json-matters.html']) {
    const redirect = await readFile(`dist/${page}`, 'utf8');
    const target = redirect.match(/content="0;url=\/#([^"]+)"/)?.[1];
    assert.ok(target && ids.includes(target), `Broken legacy redirect: ${page}`);
  }
});
