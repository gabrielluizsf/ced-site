// Checks the exported site (run `npm run build` first): each language is a
// complete page of its own, and both point to each other.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://ced-code-editor.vercel.app';
const read = (name) => readFileSync(new URL(`../out/${name}`, import.meta.url), 'utf8');
const PAGES = [
  { file: 'index.html', lang: 'en', url: SITE, heading: 'Eight themes, one window', other: 'Oito temas, uma janela' },
  { file: 'pt.html', lang: 'pt-BR', url: `${SITE}/pt`, heading: 'Oito temas, uma janela', other: 'Eight themes, one window' },
];

for (const { file, lang, url, heading, other } of PAGES) {
  const html = read(file);
  const body = html.slice(html.indexOf('<body'), html.indexOf('<script', html.indexOf('</footer>')));

  test(`${file} is written in ${lang} without JavaScript`, () => {
    assert.equal(html.match(/<html[^>]* lang="([^"]+)"/)?.[1], lang);
    assert.ok(body.includes(heading));
    assert.ok(!body.includes(other));
  });

  test(`${file} is its own canonical page and lists every language`, () => {
    assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], url);
    const links = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map((m) => [m[1], m[2]]);
    assert.deepEqual(Object.fromEntries(links), { en: SITE, pt: `${SITE}/pt`, 'x-default': SITE });
  });

  test(`${file} links to both languages and keeps the script policy`, () => {
    assert.match(body, /<a href="\/"/);
    assert.match(body, /<a href="\/pt"/);
    assert.match(html, /<meta http-equiv="Content-Security-Policy" content="script-src 'self' 'sha256-/);
  });
}

test('an unknown address still has its page', () => assert.ok(existsSync(new URL('../out/404.html', import.meta.url))));
