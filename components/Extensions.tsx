'use client';

import { useLocale } from './LocaleProvider';
import { SectionHeading } from './SectionHeading';

// From the Git extension that comes with Ced.
const MANIFEST = `"permissions": {
  "exec": ["git"],
  "workspace": "read",
  "ui": ["panel", "status"]
}`;

export function Extensions() {
  const { t } = useLocale();
  return (
    <section id="extensions" className="section" aria-labelledby="extensions-title">
      <div className="wrap">
        <SectionHeading id="extensions-title" title={t.extensions.title} lead={t.extensions.lead} />
        <div className="extensions">
          <ul className="reveal">
            {t.extensions.points.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <div className="reveal">
            <figure className="manifest">
              <figcaption>{t.extensions.example}</figcaption>
              <pre tabIndex={0}><code>{MANIFEST}</code></pre>
            </figure>
            <p className="warning">{t.extensions.warning}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
