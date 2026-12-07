import { createGlobalTheme } from '@vanilla-extract/css';

// Project-owned semantic tokens. No proprietary TDS code, font or image assets.
export const theme = createGlobalTheme(':root', {
  color: {
    primary: '#205fc8',
    primaryHover: '#194ea6',
    primarySoft: '#edf3fc',
    canvas: '#f8f9fb',
    surface: '#ffffff',
    text: '#20252d',
    secondary: '#515b68',
    muted: '#697482',
    line: '#e5e8ed',
    profit: '#bc3644',
    loss: '#205fc8',
    disabled: '#d1d6db',
  },
  radius: { control: '8px', card: '12px' },
  space: { xs: '4px', small: '8px', medium: '16px', large: '24px', xlarge: '32px' },
});
