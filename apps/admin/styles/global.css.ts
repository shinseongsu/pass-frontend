import { globalStyle } from '@vanilla-extract/css';
import { motion, typography } from '@pass/tokens';
import { theme } from '@pass/ds-web/theme.css';

globalStyle('*,*::before,*::after', { boxSizing: 'border-box' });
globalStyle('body', {
  margin: 0,
  background: theme.color.canvas,
  color: theme.color.text,
  fontFamily: typography.family.web,
  fontSize: typography.size.base,
  lineHeight: typography.lineHeight.base,
  wordBreak: 'keep-all',
  overflowWrap: 'anywhere',
  fontVariantNumeric: 'tabular-nums',
  WebkitFontSmoothing: 'antialiased',
});
globalStyle('h1,h2,h3,p,ul', { margin: 0 });
globalStyle('a', { color: 'inherit', textDecoration: 'none' });
globalStyle('a:focus-visible', {
  outline: `2px solid ${theme.color.primary}`,
  outlineOffset: 2,
});
globalStyle('svg.lucide', { width: 18, height: 18, strokeWidth: 1.5, flexShrink: 0 });
globalStyle('*,*::before,*::after', {
  '@media': {
    '(prefers-reduced-motion:reduce)': { transition: 'none !important' },
  },
});
export const ease = `${motion.fast}ms ${motion.easing}`;
