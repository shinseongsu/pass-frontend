import { style } from '@vanilla-extract/css';
import { motion, segmentedHeight } from '@pass/tokens';
import { theme } from './theme.css';

export const track = style({
  display: 'grid',
  gridAutoFlow: 'column',
  gridAutoColumns: 'minmax(0, 1fr)',
  gap: 4,
  padding: 4,
  borderRadius: theme.radius.control,
  background: theme.color.fill,
  width: 'fit-content',
  maxWidth: '100%',
  '@media': { '(max-width:600px)': { width: '100%' } },
});
export const full = style({ width: '100%' });
export const segment = style({
  minHeight: segmentedHeight - 8,
  minWidth: 72,
  padding: '0 16px',
  border: 0,
  borderRadius: 9,
  background: 'transparent',
  color: theme.color.muted,
  fontSize: theme.font.body,
  fontWeight: theme.weight.medium,
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  transition: `background ${motion.fast}ms ${motion.easing}, color ${motion.fast}ms ${motion.easing}`,
  selectors: {
    '&:hover': { color: theme.color.text },
    '&[aria-selected="true"]': {
      background: theme.color.surface,
      color: theme.color.text,
      fontWeight: theme.weight.strong,
      boxShadow: '0 1px 3px #161b221a',
    },
    '&:focus-visible': { outline: `2px solid ${theme.color.primary}`, outlineOffset: 2 },
  },
});
