'use client';

import { useEffect, useState } from 'react';
import { useLocale } from './LocaleProvider';

export function CopyButton({ text }: { text: string }) {
  const { t } = useLocale();
  const [state, setState] = useState<'copy' | 'copied' | 'failed'>('copy');

  useEffect(() => {
    if (state === 'copy') return;
    const timer = setTimeout(() => setState('copy'), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState('failed');
    }
  };

  return (
    <button type="button" className="button small" onClick={copy}>
      <span aria-live="polite">{t.install[state]}</span>
    </button>
  );
}
