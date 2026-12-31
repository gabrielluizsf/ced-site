'use client';

import { LANG, PATHS } from '@/lib/locales';
import { useLocale } from './LocaleProvider';

// Plain links: each language is a page of its own, which search engines can follow.
export function LanguageSwitch() {
  const { locale, t } = useLocale();
  return (
    <div className="lang" role="group" aria-label={t.nav.language}>
      {(['en', 'pt'] as const).map((code) => (
        <a key={code} href={PATHS[code]} hrefLang={LANG[code]} aria-current={locale === code ? 'page' : undefined}>
          {code.toUpperCase()}
        </a>
      ))}
    </div>
  );
}
