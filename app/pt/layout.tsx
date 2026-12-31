import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteDocument } from '@/components/SiteDocument';
import { pageMetadata } from '@/lib/pageMetadata';
import { THEMES } from '@/lib/themes';

export const metadata = pageMetadata('pt');
export const viewport: Viewport = { themeColor: THEMES[0].bg };

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="pt">{children}</SiteDocument>;
}
