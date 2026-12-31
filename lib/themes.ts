// The editor's own themes (only the colours the site uses). The first is the default.
export type Theme = {
  id: string; name: string; bg: string; panel: string; fg: string; dim: string;
  accent: string; accent2: string; err: string; warn: string; kw: string; str: string;
  num: string; com: string; type: string; fn: string;
};

const KEYS = ['id', 'name', 'bg', 'panel', 'fg', 'dim', 'accent', 'accent2', 'err', 'warn', 'kw', 'str', 'num', 'com', 'type', 'fn'] as const;

const rows: string[][] = [
  ['phosphor', 'Phosphor', '#0a120d', '#0f1a13', '#d2f5dc', '#5f8a6c', '#3dff8f', '#19d3b0', '#ff5c6c', '#ffd166', '#4df0a0', '#e8d36a', '#ff9f6b', '#4f7a5c', '#19d3b0', '#a8ffcf'],
  ['cyber', 'Cyber', '#0d0b1a', '#151129', '#e8e4ff', '#7a73a8', '#ff3fd8', '#1fe5ff', '#ff4d6d', '#ffd23f', '#ff3fd8', '#ffd23f', '#ff8e3f', '#5b5589', '#1fe5ff', '#9ad8ff'],
  ['amber', 'Amber', '#130d04', '#1b1307', '#ffe6b8', '#8f7448', '#ffb000', '#ff7a1a', '#ff5a4d', '#ffe066', '#ffb000', '#c8e07a', '#ff7a1a', '#7a6338', '#ffd27a', '#ffcb6b'],
  ['ice', 'Ice', '#08111d', '#0d1a2b', '#d8ecff', '#5f80a3', '#38bdf8', '#818cf8', '#fb7185', '#fcd34d', '#38bdf8', '#a7f3d0', '#fda4af', '#4b6a8a', '#818cf8', '#7dd3fc'],
  ['crimson', 'Crimson', '#150a0d', '#1f1015', '#ffe3e6', '#9a6b73', '#ff3d57', '#ff9d5c', '#ff6b81', '#ffd166', '#ff3d57', '#ffd166', '#ff9d5c', '#7d4a53', '#ff9d5c', '#ffb3be'],
  ['violet', 'Violet', '#110c1b', '#19112a', '#ece4ff', '#8573a8', '#a78bfa', '#34d399', '#fb7185', '#fbbf24', '#a78bfa', '#86efac', '#fbbf24', '#5e4f80', '#34d399', '#c4b5fd'],
  ['paper', 'Paper', '#f5f2ea', '#ebe6d9', '#1d2733', '#7a8594', '#0a7a55', '#b45309', '#c62828', '#b45309', '#0a7a55', '#9a6700', '#b45309', '#8a95a3', '#0369a1', '#1d4ed8'],
  ['carbon', 'Carbon', '#101112', '#18191b', '#e8e9eb', '#8b8f96', '#78a9ff', '#3ddbd9', '#ff6b72', '#f1c21b', '#be95ff', '#6fdc8c', '#ffab6b', '#70757d', '#3ddbd9', '#82b1ff'],
];

export const THEMES: Theme[] = rows.map(
  (row) => Object.fromEntries(KEYS.map((key, i) => [key, row[i]])) as Theme,
);
