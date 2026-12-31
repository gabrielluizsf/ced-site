// Deployment settings. All values are inlined at build time.

/** Returns the URL only if it is a plain http(s) URL; it ends up inside shell commands. */
function safeUrl(value: string | undefined): string {
  if (!value || !URL.canParse(value)) return '';
  const url = new URL(value);
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return '';
  return (url.origin + url.pathname).replace(/\/+$/, '');
}

export const SITE_URL =
  safeUrl(process.env.NEXT_PUBLIC_SITE_URL) ||
  safeUrl(process.env.SITE_FALLBACK_URL) ||
  'http://localhost:3000';

/** GitHub repository as "owner/name". */
const repo = process.env.NEXT_PUBLIC_REPO || 'gabrielluizsf/ced';

/** Empty when the value is not "owner/name"; that hides every GitHub link. */
export const REPO_URL = /^[\w-]+\/[\w.-]+$/.test(repo) ? `https://github.com/${repo}` : '';
