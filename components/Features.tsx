'use client';

import { useLocale } from './LocaleProvider';
import { SectionHeading } from './SectionHeading';

const LANGUAGES = ['C', 'C++', 'Rust', 'Zig', 'Python', 'Java', 'Go', 'TypeScript', 'JavaScript', 'JSX', 'HTML', 'CSS'];

export function Features() {
  const { t } = useLocale();
  return (
    <section id="features" className="section" aria-labelledby="features-title">
      <div className="wrap">
        <SectionHeading id="features-title" title={t.features.title} lead={t.features.lead} />
        <ul className="features reveal">
          {t.features.items.map(([title, text, key]) => (
            <li key={title}>
              <kbd>{key}</kbd>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <div className="languages reveal">
          <h3>{t.features.languages}</h3>
          <ul>{LANGUAGES.map((language) => <li key={language}>{language}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
