'use client';

import { useEffect, useState } from 'react';
import { SHOT, shot, type View } from '@/lib/shots';
import { THEMES } from '@/lib/themes';
import { themeStyle } from '@/lib/themeStyle';
import { useLocale } from './LocaleProvider';
import { SectionHeading } from './SectionHeading';
import { ThemePicker } from './ThemePicker';
import { ViewPicker } from './ViewPicker';

export function Showcase() {
  const { t } = useLocale();
  const [theme, setTheme] = useState(THEMES[0]);
  const [view, setView] = useState<View>('editor');

  // The chosen theme paints the whole page, not only the picture.
  useEffect(() => {
    const root = document.documentElement;
    for (const [name, value] of Object.entries(themeStyle(theme))) root.style.setProperty(name, String(value));
    root.style.colorScheme = theme.id === 'paper' ? 'light' : 'dark';
  }, [theme]);

  return (
    <section id="app" className="section" aria-labelledby="app-title">
      <div className="wrap">
        <SectionHeading id="app-title" title={t.showcase.title} lead={t.showcase.lead} />
        <div className="pickers">
          <ViewPicker selected={view} onSelect={setView} />
          <ThemePicker selected={theme} onSelect={setTheme} />
        </div>
        <figure className="window reveal">
          <img src={shot(view, theme.id)} width={SHOT.width} height={SHOT.height} alt={t.showcase.alt[view]} />
        </figure>
      </div>
    </section>
  );
}
