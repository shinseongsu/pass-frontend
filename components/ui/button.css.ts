import { style, styleVariants } from '@vanilla-extract/css';
import { theme } from '@/styles/theme.css';

export const button = style({
  border: '1px solid transparent',
  borderRadius: theme.radius.control,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.space.small,
  padding: '8px 16px',
  minHeight: 40,
  fontSize: 14,
  lineHeight: 1.4,
  fontWeight: 500,
  cursor: 'pointer',
  transition:
    'background 160ms cubic-bezier(0.22, 1, 0.36, 1), transform 160ms cubic-bezier(0.22, 1, 0.36, 1)',
  selectors: {
    '&:disabled': { opacity: 0.5, cursor: 'wait' },
    '&:focus-visible': { outline: `2px solid ${theme.color.primary}`, outlineOffset: 3 },
    '&:active:not(:disabled)': { transform: 'scale(0.98)' },
  },
});
export const variants = styleVariants({
  primary: {
    color: theme.color.surface,
    background: theme.color.primary,
    ':hover': { background: theme.color.primaryHover },
  },
  secondary: {
    color: theme.color.secondary,
    background: theme.color.surface,
    borderColor: theme.color.line,
    ':hover': { background: theme.color.canvas },
  },
  subtle: { color: theme.color.primary, background: theme.color.primarySoft },
});
