import { Extensions } from '@/components/Extensions';
import { Features } from '@/components/Features';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Install } from '@/components/Install';
import { LocaleProvider } from '@/components/LocaleProvider';
import { Showcase } from '@/components/Showcase';
import type { Locale } from '@/lib/dictionary';

export function Home({ locale }: { locale: Locale }) {
  return (
    <LocaleProvider locale={locale}>
      <div id="top" />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Showcase />
        <Features />
        <Extensions />
        <Install />
      </main>
      <Footer />
    </LocaleProvider>
  );
}
