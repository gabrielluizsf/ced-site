'use client';

import { REPO_URL } from '@/lib/config';
import { useLocale } from './LocaleProvider';

export function Footer() {
  const { t } = useLocale();
  return (
    <footer className="footer">
      <div className="wrap">
        <p>{t.footer.tagline}</p>
        {REPO_URL && <a href={REPO_URL} target="_blank" rel="noopener noreferrer">{t.footer.source}</a>}
        <a href="#top">{t.footer.top}</a>
      </div>
    </footer>
  );
}
