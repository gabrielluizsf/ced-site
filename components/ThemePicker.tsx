'use client';

import { THEMES, type Theme } from '@/lib/themes';
import { useLocale } from './LocaleProvider';

export function ThemePicker({ selected, onSelect }: { selected: Theme; onSelect: (theme: Theme) => void }) {
  const { t } = useLocale();
  return (
    <div className="picker" role="group" aria-label={t.showcase.picker}>
      {THEMES.map((theme) => (
        <button key={theme.id} type="button" aria-pressed={theme.id === selected.id} onClick={() => onSelect(theme)}>
          <span className="swatch" aria-hidden="true" style={{ background: theme.bg, borderColor: theme.accent }}>
            <span style={{ background: theme.accent }} />
            <span style={{ background: theme.accent2 }} />
          </span>
          {theme.name}
        </button>
      ))}
    </div>
  );
}
