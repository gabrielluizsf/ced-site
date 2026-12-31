// Real pictures of the editor, one per screen and theme, in public/shots.
export const VIEWS = ['editor', 'agents', 'extensions'] as const;
export type View = (typeof VIEWS)[number];
export const SHOT = { width: 1440, height: 860 };
export const shot = (view: View, theme: string) => `/shots/${view}-${theme}.webp`;
