import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { MOTTO } from '@/lib/brand';
import { SITE_URL } from '@/lib/config';
import { THEMES } from '@/lib/themes';
import { themeStyle } from '@/lib/themeStyle';
import '@/styles/base.css';
import '@/styles/header.css';
import '@/styles/hero.css';
import '@/styles/showcase.css';
import '@/styles/sections.css';
import '@/styles/install.css';
import '@/styles/motion.css';

const title = `Ced — ${MOTTO}`;
const description = 'Code editor for Linux and Windows, built in Rust, with LSP, an embedded terminal, 7 themes, TypeScript extensions and a live view of your AI agents.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', siteName: 'Ced', type: 'website', locale: 'en_US', alternateLocale: 'pt_BR', images: [{ url: '/cover.png', width: 1280, height: 640, alt: MOTTO }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/cover.png'] },
};

export const viewport: Viewport = { themeColor: THEMES[0].bg };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" style={themeStyle(THEMES[0])}>
      <body>{children}</body>
    </html>
  );
}
