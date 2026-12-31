// Deployment settings. All values are inlined at build time.

/** Returns the URL only if it is a plain http(s) URL; it ends up inside shell commands. */
function safeUrl(value: string | undefined): string {
  if (!value || !URL.canParse(value)) return '';
  const url = new URL(value);
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return '';
  return (url.origin + url.pathname).replace(/\/+$/, '');
}

/**
 * The one public address: canonical link, sitemap and install commands.
 * Not taken from Vercel, which reports the shortest domain, even one that only redirects.
 */
export const SITE_URL = safeUrl(process.env.NEXT_PUBLIC_SITE_URL) || 'https://ced-code-editor.vercel.app';

/** GitHub repository as "owner/name". */
const repo = process.env.NEXT_PUBLIC_REPO || 'gabrielluizsf/ced';

/** Empty when the value is not "owner/name"; that hides every GitHub link. */
export const REPO_URL = /^[\w-]+\/[\w.-]+$/.test(repo) ? `https://github.com/${repo}` : '';
