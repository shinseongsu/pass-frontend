// Numbers are pixels. Web converts them to `px`, React Native uses them as is.
export const space = { xs: 4, small: 8, medium: 16, large: 24, xlarge: 32, xxlarge: 48 } as const;

// Controls 12, cards 16, sheets 24. `pill` is for round chips and tiles.
export const radius = { small: 8, control: 12, card: 16, sheet: 24, pill: 999 } as const;

// Bigger than before (2026-12-12): body text is 15–16, amounts that answer the screen's question are large.
export const typography = {
  family: {
    web: "'Noto Sans KR Variable', sans-serif",
    native: undefined,
  },
  size: {
    caption: 13,
    small: 14,
    body: 15,
    base: 16,
    subtitle: 18,
    title: 22,
    heading: 28,
    display: 36,
    hero: 44,
  },
  weight: { regular: '400', medium: '500', strong: '600', bold: '700' },
  lineHeight: { base: 1.6, control: 1.4, tight: 1.25 },
} as const;

// Neutral, soft and small shadows. Only sheets and floating bars use them; cards stay flat.
export const shadow = {
  hairline: { x: 0, y: 1, blur: 2, color: '#161b22', opacity: 0.04 },
  raised: { x: 0, y: 8, blur: 24, color: '#161b22', opacity: 0.08 },
  overlay: { x: 0, y: 20, blur: 64, color: '#161b22', opacity: 0.16 },
} as const;

// Width limits used by the web screens (max-width media queries).
export const breakpoint = {
  narrow: 360,
  phone: 600,
  compact: 720,
  tablet: 900,
  laptop: 1200,
  inspector: 1279,
} as const;

export const motion = { fast: 160, enter: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' } as const;
