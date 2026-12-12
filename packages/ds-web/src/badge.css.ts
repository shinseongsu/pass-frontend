import { style, styleVariants, type StyleRule } from '@vanilla-extract/css';
import type { BadgeVariant } from '@pass/tokens';
import { theme } from './theme.css';

export const badge = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 4,
  minHeight: 24,
  padding: '0 8px',
  borderRadius: 6,
  fontSize: 13,
  fontWeight: 600,
  whiteSpace: 'nowrap',
});
export const variants = styleVariants<Record<BadgeVariant, StyleRule>>({
  neutral: { color: theme.color.secondary, background: theme.color.fill },
  primary: { color: theme.color.primaryText, background: theme.color.primarySoft },
  warning: { color: theme.color.warning, background: theme.color.warningSoft },
  buy: { color: theme.color.profitPressed, background: theme.color.profitSoft },
  sell: { color: theme.color.loss, background: theme.color.lossSoft },
});
