'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { dictionaries, type Dictionary, type Locale } from '@/lib/dictionary';

type LocaleValue = { locale: Locale; t: Dictionary; setLocale: (locale: Locale) => void };

const LocaleContext = createContext<LocaleValue>({ locale: 'en', t: dictionaries.en, setLocale: () => {} });
const STORAGE_KEY = 'ced-locale';

export const useLocale = () => useContext(LocaleContext);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setState] = useState<Locale>('en');

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === 'pt') setState('pt');
    } catch {
      // Storage can be blocked; the default language stays.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
  }, [locale]);

  const setLocale = (next: Locale) => {
    setState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Not persisted, still applied.
    }
  };

  return <LocaleContext.Provider value={{ locale, t: dictionaries[locale], setLocale }}>{children}</LocaleContext.Provider>;
}
