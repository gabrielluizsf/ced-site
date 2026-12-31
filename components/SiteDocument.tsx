import type { ReactNode } from 'react';
import type { Locale } from '@/lib/dictionary';
import { LANG } from '@/lib/locales';
import { THEMES } from '@/lib/themes';
import { themeStyle } from '@/lib/themeStyle';
import '@/styles/base.css';
import '@/styles/header.css';
import '@/styles/hero.css';
import '@/styles/showcase.css';
import '@/styles/sections.css';
import '@/styles/install.css';
import '@/styles/motion.css';

/** The <html> of every page. Each language has its own root layout, so `lang` is right without JavaScript. */
export function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={LANG[locale]} style={themeStyle(THEMES[0])}>
      <body>{children}</body>
    </html>
  );
}
