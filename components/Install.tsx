'use client';

import { useEffect, useState, type KeyboardEvent } from 'react';
import { REPO_URL, SITE_URL } from '@/lib/config';
import { InstallPanel } from './InstallPanel';
import { useLocale } from './LocaleProvider';
import { SectionHeading } from './SectionHeading';

const SYSTEMS = [
  { id: 'linux', label: 'Linux', script: '/install.sh', command: `curl -fsSL ${SITE_URL}/install.sh | sh` },
  { id: 'windows', label: 'Windows', script: '/install.ps1', command: `irm ${SITE_URL}/install.ps1 | iex` },
] as const;

export function Install() {
  const { t } = useLocale();
  // null until mounted, so both commands are readable without JavaScript.
  const [active, setActive] = useState<number | null>(null);
  const selected = active ?? 0;

  useEffect(() => setActive(/Windows/i.test(navigator.userAgent) ? 1 : 0), []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const next = selected === 1 ? 0 : 1;
    setActive(next);
    event.currentTarget.querySelectorAll('button')[next]?.focus();
  };

  return (
    <section id="install" className="section" aria-labelledby="install-title">
      <div className="wrap narrow">
        <SectionHeading id="install-title" title={t.install.title} lead={t.install.lead} />
        <div className="install">
          <div className="tabs" role="tablist" aria-label={t.install.tabs} onKeyDown={onKeyDown}>
            {SYSTEMS.map((system, i) => (
              <button key={system.id} type="button" role="tab" id={`tab-${system.id}`} aria-controls={`panel-${system.id}`}
                aria-selected={selected === i} tabIndex={selected === i ? 0 : -1} onClick={() => setActive(i)}>
                {system.label}
              </button>
            ))}
          </div>
          {SYSTEMS.map((system, i) => (
            <InstallPanel key={system.id} {...system} intro={t.install[system.id]} hidden={active !== null && active !== i} />
          ))}
        </div>
        {REPO_URL && <p className="releases"><a href={`${REPO_URL}/releases`} target="_blank" rel="noopener noreferrer">{t.install.releases}</a></p>}
      </div>
    </section>
  );
}
