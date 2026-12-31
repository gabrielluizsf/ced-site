'use client';

import { MOTTO } from '@/lib/brand';
import { useLocale } from './LocaleProvider';
import { Orb } from './Orb';
import { Parallax } from './Parallax';
import { Tags } from './Tags';

const FRAGMENTS = ['fn main() {', 'export function activate()', '#include <stdio.h>', 'const std = @import("std");', 'def run():', 'func main() {'];

export function Hero() {
  const { t } = useLocale();
  return (
    <Parallax className="hero">
      <div className="layer layer-grid" aria-hidden="true" />
      <div className="layer layer-code" aria-hidden="true">
        {FRAGMENTS.map((fragment) => <span key={fragment}>{fragment}</span>)}
      </div>
      <div className="wrap hero-row">
        <div className="hero-text">
          <p className="kicker">{t.hero.kicker}</p>
          <h1>{MOTTO}</h1>
          <p className="lead">{t.hero.lead}</p>
          <Tags />
          <div className="actions">
            <a className="button" href="#install">{t.hero.cta}</a>
            <a className="button ghost" href="#app">{t.hero.secondary}</a>
          </div>
          <p className="platforms">{t.hero.platforms}</p>
        </div>
        <div className="hero-orb">
          <Orb />
          <p aria-hidden="true">CED</p>
        </div>
      </div>
    </Parallax>
  );
}
