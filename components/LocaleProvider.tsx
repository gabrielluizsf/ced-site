'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { dictionaries, type Locale } from '@/lib/dictionary';

const LocaleContext = createContext<Locale>('en');

export function useLocale() {
  const locale = useContext(LocaleContext);
  return { locale, t: dictionaries[locale] };
}

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}
