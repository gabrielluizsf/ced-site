import type { Metadata } from 'next';
import { MOTTO } from './brand';
import { SITE_URL } from './config';
import { dictionaries, type Locale } from './dictionary';
import { PATHS } from './locales';

const OG_LOCALE: Record<Locale, string> = { en: 'en_US', pt: 'pt_BR' };

export function pageMetadata(locale: Locale): Metadata {
  const { title, description } = dictionaries[locale].meta;
  const url = PATHS[locale];
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    // Both pages must list both languages, or search engines ignore the links.
    alternates: { canonical: url, languages: { en: PATHS.en, pt: PATHS.pt, 'x-default': PATHS.en } },
    openGraph: {
      title, description, url, siteName: 'Ced', type: 'website',
      locale: OG_LOCALE[locale], alternateLocale: OG_LOCALE[locale === 'en' ? 'pt' : 'en'],
      images: [{ url: '/cover.png', width: 1280, height: 640, alt: MOTTO }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/cover.png'] },
  };
}
