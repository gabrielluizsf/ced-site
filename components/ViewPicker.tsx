'use client';

import { VIEWS, type View } from '@/lib/shots';
import { useLocale } from './LocaleProvider';

export function ViewPicker({ selected, onSelect }: { selected: View; onSelect: (view: View) => void }) {
  const { t } = useLocale();
  return (
    <div className="views" role="group" aria-label={t.showcase.view}>
      {VIEWS.map((view) => (
        <button key={view} type="button" aria-pressed={view === selected} onClick={() => onSelect(view)}>
          {t.showcase.views[view]}
        </button>
      ))}
    </div>
  );
}
