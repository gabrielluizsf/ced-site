// Checks the exported site (run `npm run build` first): every place that names
// the site's address must agree, or search engines skip the page.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://ced-code-editor.vercel.app';
const read = (name) => readFileSync(new URL(`../out/${name}`, import.meta.url), 'utf8');

test('the canonical link and the shared address are the public one', () => {
  const html = read('index.html');
  assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], SITE);
  assert.equal(html.match(/<meta property="og:url" content="([^"]+)"/)?.[1], SITE);
});

test('the install commands download from the public address', () => {
  const html = read('index.html');
  assert.ok(html.includes(`curl -fsSL ${SITE}/install.sh | sh`));
  assert.ok(html.includes(`irm ${SITE}/install.ps1 | iex`));
});

test('the page may be indexed', () => {
  assert.doesNotMatch(read('index.html'), /<meta name="(robots|googlebot)" content="[^"]*noindex/);
  assert.doesNotMatch(read('robots.txt'), /^Disallow: \S/m);
});

test('robots.txt leads to a sitemap that lists both pages', () => {
  assert.ok(read('robots.txt').includes(`Sitemap: ${SITE}/sitemap.xml`));
  assert.deepEqual([...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]), [SITE, `${SITE}/pt`]);
});
