import { style, styleVariants, type StyleRule } from '@vanilla-extract/css';
import {
  buttonFontSize,
  buttonHeight,
  buttonRadius,
  motion,
  type ButtonSize,
  type ButtonVariant,
} from '@pass/tokens';
import { theme } from './theme.css';

const ease = `${motion.fast}ms ${motion.easing}`;

export const button = style({
  border: '1px solid transparent',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.space.small,
  padding: '0 20px',
  lineHeight: 1.3,
  fontWeight: theme.weight.strong,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  transition: `background ${ease}, color ${ease}, transform ${ease}`,
  selectors: {
    // Cannot press: a grey fill with a label that still reads (4.5:1), never a faded colour.
    '&:disabled, &[aria-disabled="true"]': {
      background: theme.color.disabled,
      borderColor: theme.color.disabled,
      color: theme.color.disabledText,
      cursor: 'not-allowed',
      opacity: 1,
    },
    '&:focus-visible': { outline: `2px solid ${theme.color.primary}`, outlineOffset: 3 },
    '&:active:not(:disabled)': { transform: 'scale(0.98)' },
  },
});

export const block = style({ width: '100%' });

export const sizes = styleVariants<Record<ButtonSize, StyleRule>>({
  large: { minHeight: buttonHeight.large, borderRadius: buttonRadius.large, fontSize: buttonFontSize.large },
  medium: { minHeight: buttonHeight.medium, borderRadius: buttonRadius.medium, fontSize: buttonFontSize.medium },
  small: {
    minHeight: buttonHeight.small,
    borderRadius: buttonRadius.small,
    fontSize: buttonFontSize.small,
    padding: '0 14px',
  },
});

const filled = (bg: string, pressed: string): StyleRule => ({
  color: theme.color.surface,
  background: bg,
  selectors: { '&:hover:not(:disabled)': { background: pressed }, '&:active:not(:disabled)': { background: pressed } },
});

export const variants = styleVariants<Record<ButtonVariant, StyleRule>>({
  primary: filled(theme.color.primary, theme.color.primaryPressed),
  buy: filled(theme.color.profit, theme.color.profitPressed),
  sell: filled(theme.color.loss, theme.color.lossPressed),
  secondary: {
    color: theme.color.text,
    background: theme.color.fill,
    selectors: { '&:hover:not(:disabled)': { background: theme.color.line } },
  },
  subtle: {
    color: theme.color.primaryText,
    background: theme.color.primarySoft,
    selectors: { '&:hover:not(:disabled)': { background: '#dbe7fd' } },
  },
});
