'use client';

import { REPO_URL } from '@/lib/config';
import { LanguageSwitch } from './LanguageSwitch';
import { useLocale } from './LocaleProvider';
import { Orb } from './Orb';

export function Header() {
  const { t } = useLocale();
  return (
    <header className="header">
      <a className="skip" href="#main">{t.nav.skip}</a>
      <div className="wrap header-row">
        <a className="brand" href="#top"><Orb className="brand-orb" />CED</a>
        <nav aria-label={t.nav.main} className="nav">
          <a href="#app">{t.nav.app}</a>
          <a href="#features">{t.nav.features}</a>
          <a href="#extensions">{t.nav.extensions}</a>
          {REPO_URL && <a href={REPO_URL} target="_blank" rel="noopener noreferrer">GitHub</a>}
        </nav>
        <LanguageSwitch />
        <a className="button small" href="#install">{t.nav.install}</a>
      </div>
    </header>
  );
}
