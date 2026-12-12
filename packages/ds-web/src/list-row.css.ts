import { style } from '@vanilla-extract/css';
import { listRowHeight, motion } from '@pass/tokens';
import { theme } from './theme.css';

export const row = style({
  display: 'flex',
  alignItems: 'center',
  gap: 14,
  // The hover surface reaches 12px past the text on both sides; the text stays on the panel's edge.
  boxSizing: 'border-box',
  width: 'calc(100% + 24px)',
  minHeight: listRowHeight,
  padding: '12px',
  margin: '0 -12px',
  border: 0,
  borderRadius: theme.radius.control,
  background: 'transparent',
  color: 'inherit',
  font: 'inherit',
  textAlign: 'left',
  textDecoration: 'none',
  transition: `background ${motion.fast}ms ${motion.easing}`,
  selectors: {
    'a&:hover, button&:hover': { background: theme.color.canvas },
    '&:focus-visible': { outline: `2px solid ${theme.color.primary}`, outlineOffset: 0 },
  },
});
export const main = style({ flex: 1, minWidth: 0, display: 'grid', gap: 2 });
export const side = style({ display: 'grid', gap: 2, justifyItems: 'end', textAlign: 'right', flexShrink: 0 });
export const title = style({
  fontSize: theme.font.base,
  fontWeight: theme.weight.strong,
  color: theme.color.text,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});
export const sub = style({ fontSize: theme.font.small, color: theme.color.muted, minWidth: 0 });
export const value = style({ fontSize: theme.font.base, fontWeight: theme.weight.strong, color: theme.color.text });
export const up = style({ color: theme.color.profit });
export const down = style({ color: theme.color.loss });
