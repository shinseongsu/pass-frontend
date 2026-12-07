import { globalStyle } from '@vanilla-extract/css';
import { theme } from './theme.css';

globalStyle(':root', {
  vars: {
    '--bg': theme.color.canvas,
    '--surface': theme.color.surface,
    '--ink': theme.color.text,
    '--secondary': theme.color.secondary,
    '--muted': theme.color.muted,
    '--line': theme.color.line,
    '--primary': theme.color.primary,
    '--soft': theme.color.primarySoft,
    '--red': theme.color.profit,
    '--blue': theme.color.loss,
    '--sidebar': '216px',
    '--topbar': '72px',
    '--ease': 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
});
globalStyle('*,*::before,*::after', { boxSizing: 'border-box' });
globalStyle('body', {
  margin: 0,
  background: 'var(--bg)',
  color: 'var(--ink)',
  fontFamily: "'Noto Sans KR Variable', sans-serif",
  fontSize: 14,
  lineHeight: 1.6,
  letterSpacing: 0,
  wordBreak: 'keep-all',
  overflowWrap: 'anywhere',
  fontVariantNumeric: 'tabular-nums',
  WebkitFontSmoothing: 'antialiased',
});
globalStyle('button,input', { font: 'inherit', color: 'inherit' });
globalStyle('button', {
  cursor: 'pointer',
  transition:
    'background 160ms var(--ease), color 160ms var(--ease), border-color 160ms var(--ease)',
});
globalStyle('button:disabled', { cursor: 'wait', opacity: 0.6 });
globalStyle('button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible', {
  outline: '2px solid var(--primary)',
  outlineOffset: 4,
});
globalStyle('svg', { verticalAlign: 'middle', flexShrink: 0 });
globalStyle('svg.lucide', { width: 18, height: 18, strokeWidth: 1.5 });
globalStyle('h1,h2,h3,p', { margin: 0 });
globalStyle('h1,h2', { textWrap: 'balance' });
globalStyle('.positive', { color: 'var(--red)' });
globalStyle('.negative', { color: 'var(--blue)' });
globalStyle('.icon-button', {
  display: 'grid',
  placeItems: 'center',
  padding: 8,
  minWidth: 40,
  minHeight: 40,
  border: 0,
  borderRadius: 8,
  background: 'transparent',
  color: 'var(--secondary)',
});
globalStyle('.icon-button:hover', { background: 'var(--bg)' });
globalStyle('.mobile-menu,.close-menu,.mobile-holdings,.sidebar-backdrop', { display: 'none' });
globalStyle('*,*::before,*::after', {
  '@media': {
    '(prefers-reduced-motion:reduce)': {
      animation: 'none !important',
      transition: 'none !important',
    },
  },
});
