import type { CSSProperties } from 'react';
import type { Theme } from './themes';

/** CSS custom properties for one theme. */
export function themeStyle({ id, name, ...colors }: Theme): CSSProperties {
  return Object.fromEntries(Object.entries(colors).map(([key, value]) => [`--${key}`, value])) as CSSProperties;
}
