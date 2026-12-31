'use client';

import { useLocale } from './LocaleProvider';

export function LanguageSwitch() {
  const { locale, t, setLocale } = useLocale();
  return (
    <div className="lang" role="group" aria-label={t.nav.language}>
      {(['en', 'pt'] as const).map((code) => (
        <button key={code} type="button" aria-pressed={locale === code} onClick={() => setLocale(code)}>
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
