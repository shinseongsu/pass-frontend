import { globalStyle } from '@vanilla-extract/css';
import { theme } from '@pass/ds-web/theme.css';

globalStyle(':root', {
  vars: {
    '--bg': theme.color.canvas,
    '--canvas': theme.color.canvas,
    '--surface': theme.color.surface,
    '--fill': theme.color.fill,
    '--line-strong': theme.color.lineStrong,
    '--ink': theme.color.text,
    '--secondary': theme.color.secondary,
    '--muted': theme.color.muted,
    '--line': theme.color.line,
    '--primary': theme.color.primary,
    '--primary-pressed': theme.color.primaryPressed,
    '--primary-text': theme.color.primaryText,
    '--soft': theme.color.primarySoft,
    '--red': theme.color.profit,
    '--red-soft': theme.color.profitSoft,
    '--red-pressed': theme.color.profitPressed,
    '--blue': theme.color.loss,
    '--blue-soft': theme.color.lossSoft,
    '--blue-pressed': theme.color.lossPressed,
    '--warning': theme.color.warning,
    '--warning-soft': theme.color.warningSoft,
    '--disabled': theme.color.disabled,
    '--disabled-text': theme.color.disabledText,
    '--ease': 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
});
globalStyle('*,*::before,*::after', { boxSizing: 'border-box' });
globalStyle('body', {
  margin: 0,
  background: 'var(--bg)',
  color: 'var(--ink)',
  fontFamily: "'Noto Sans KR Variable', sans-serif",
  fontSize: 15,
  lineHeight: 1.6,
  letterSpacing: 0,
  wordBreak: 'keep-all',
  overflowWrap: 'anywhere',
  fontVariantNumeric: 'tabular-nums',
  WebkitFontSmoothing: 'antialiased',
});
globalStyle('button,input,select', { font: 'inherit', color: 'inherit' });
globalStyle('button', {
  cursor: 'pointer',
  transition:
    'background 160ms var(--ease), color 160ms var(--ease), border-color 160ms var(--ease)',
});
// Cannot press: grey fill, readable label. Never a faded control that looks broken.
globalStyle('button:disabled', { cursor: 'not-allowed' });
globalStyle('button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible', {
  outline: '2px solid var(--primary)',
  outlineOffset: 4,
});
globalStyle('svg', { verticalAlign: 'middle', flexShrink: 0 });
globalStyle('svg.lucide', { width: 20, height: 20, strokeWidth: 1.75 });
globalStyle('h1,h2,h3,p', { margin: 0 });
globalStyle('h1,h2', { textWrap: 'balance' });
globalStyle('.positive', { color: 'var(--red)' });
globalStyle('.negative', { color: 'var(--blue)' });
globalStyle('.icon-button', {
  display: 'grid',
  placeItems: 'center',
  padding: 8,
  minWidth: 44,
  minHeight: 44,
  border: 0,
  borderRadius: 12,
  background: 'transparent',
  color: 'var(--secondary)',
});
globalStyle('.icon-button:hover', { background: 'var(--bg)' });
globalStyle('*,*::before,*::after', {
  '@media': {
    '(prefers-reduced-motion:reduce)': {
      animation: 'none !important',
      transition: 'none !important',
    },
  },
});
