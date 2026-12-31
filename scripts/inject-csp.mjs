// Adds a hash-based CSP <meta> to every exported page. The header in vercel.json
// must allow inline scripts (their content changes per build); browsers enforce
// both policies, so only the scripts hashed here can run.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = fileURLToPath(new URL('../out', import.meta.url));
const INLINE_SCRIPT = /<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g;
const CHARSET = '<meta charSet="utf-8"/>';

for (const name of readdirSync(OUT, { recursive: true })) {
  if (!name.endsWith('.html')) continue;
  const file = join(OUT, name);
  const html = readFileSync(file, 'utf8');
  const hashes = [...html.matchAll(INLINE_SCRIPT)].map(
    ([, body]) => `'sha256-${createHash('sha256').update(body).digest('base64')}'`,
  );
  if (!html.includes(CHARSET)) throw new Error(`no charset tag to anchor the CSP in ${name}`);
  const meta = `<meta http-equiv="Content-Security-Policy" content="script-src 'self' ${hashes.join(' ')}"/>`;
  writeFileSync(file, html.replace(CHARSET, () => CHARSET + meta));
}
