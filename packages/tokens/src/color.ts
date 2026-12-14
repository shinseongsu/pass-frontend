// Project-owned semantic colors (2026-12-12). No proprietary TDS code, font or image assets, and no copied brand values.
// Contrast (WCAG): every text color below reaches 4.5:1 on `surface`; `muted` also on `canvas`.
export const color = {
  // Accent (A1, 2026-12-12): a bright, clear blue for the one action that matters on a screen.
  // It is kept apart from the loss/sell indigo by hue and depth, so blue-violet always means down/sell.
  primary: '#1b64f2',
  primaryPressed: '#1450c8',
  primarySoft: '#e8f0fe',
  primaryText: '#1450c8',
  // Neutrals: one cool grey ramp. Background, raised surface, lines and three text roles.
  canvas: '#f3f5f8',
  surface: '#ffffff',
  fill: '#eef1f5',
  line: '#e6e9ee',
  lineStrong: '#d3d8df',
  text: '#161b22',
  secondary: '#4a5462',
  muted: '#5f6a78',
  // Up/buy red and down/sell indigo. `*Soft` is a tinted background, `*Pressed` the pressed button.
  profit: '#e02d3c',
  profitPressed: '#c22231',
  profitSoft: '#fdecee',
  loss: '#3d4ed8',
  lossPressed: '#2f3eb8',
  lossSoft: '#eef0fd',
  // A button that cannot be pressed keeps a readable label (4.5:1 on its own fill).
  disabled: '#e9ecf0',
  disabledText: '#5f6a78',
  // Warnings and errors are brown, never red (red means up/buy).
  warning: '#9a5a0c',
  warningSoft: '#fff5e8',
  // "Working as it should" (a status dot on the admin screens, 아키텍처 Q-13). Green, never used for money moves.
  ok: '#1f8a5b',
} as const;

export type ColorToken = keyof typeof color;

// Faces for instruments and coins (initial on a round tile). Our own eight tones, all with white text at 5:1 or more.
// No blue or indigo: those mean the main action (primary) and down/sell, so a face never reads as either.
export const markPalette = [
  '#0f7b6c', // teal
  '#b4441c', // burnt orange
  '#a3306b', // magenta
  '#2f6f2f', // green
  '#8a5a00', // ochre
  '#7a3e9d', // plum
  '#4d5b6a', // slate
  '#5d6b12', // olive
] as const;

/**
 * The same symbol always gets the same tile color. A small string hash with one mixing step, chosen so that common
 * neighbours (삼성전자·SK하이닉스·NAVER, BTC·ETH·XRP·SOL, AAPL·MSFT·NVDA·TSLA) land on different tones.
 */
export function markColor(key: string) {
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) hash = (hash * 19 + key.charCodeAt(i)) >>> 0;
  return markPalette[((hash ^ (hash >>> 10)) >>> 0) % markPalette.length];
}

/** The first letter shown on the tile: a Hangul/Latin initial, digits skipped (`KRW-BTC` → `B`). */
export function markInitial(name: string) {
  const clean = name.replace(/^KRW-/, '').replace(/[^\p{L}]/gu, '');
  return (clean[0] ?? name[0] ?? '?').toUpperCase();
}
