'use client';

import { CopyButton } from './CopyButton';
import { useLocale } from './LocaleProvider';

type Props = { id: string; intro: string; command: string; script: string; hidden: boolean };

export function InstallPanel({ id, intro, command, script, hidden }: Props) {
  const { t } = useLocale();
  return (
    <div className="panel" role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} hidden={hidden}>
      <p>{intro}</p>
      <div className="command">
        <pre tabIndex={0}><code>{command}</code></pre>
        <CopyButton text={command} />
      </div>
      <a href={script}>{t.install.view} ({script.slice(1)})</a>
    </div>
  );
}
