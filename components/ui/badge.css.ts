import { style, styleVariants } from '@vanilla-extract/css';
import { theme } from '@/styles/theme.css';

export const badge = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: '5px 9px',
  borderRadius: 7,
  fontSize: 12,
  fontWeight: 600,
});
export const variants = styleVariants({
  neutral: { color: theme.color.secondary, background: theme.color.canvas },
  primary: { color: theme.color.primary, background: theme.color.primarySoft },
  warning: { color: '#97672c', background: '#fcf3e6' },
});
