import { keyframes, style } from '@vanilla-extract/css';
import { theme } from '@pass/ds-web/theme.css';

// Operator login: one narrow card; the console's chrome stays out until the operator is known.
export const page = style({
  minHeight: '100dvh',
  display: 'grid',
  placeItems: 'start center',
  padding: '72px 24px',
});
export const column = style({
  width: '100%',
  maxWidth: 380,
  display: 'grid',
  gap: theme.space.large,
});
export const brand = style({
  display: 'flex',
  alignItems: 'baseline',
  gap: theme.space.small,
  fontSize: 20,
  fontWeight: 600,
});
export const brandNote = style({ color: theme.color.muted, fontSize: 13, fontWeight: 500 });
export const card = style({
  display: 'grid',
  gap: 20,
  padding: 28,
  borderRadius: 16,
  border: `1px solid ${theme.color.line}`,
  background: theme.color.surface,
});
export const title = style({ fontSize: 20, fontWeight: 600 });
export const lead = style({
  marginTop: theme.space.xs,
  fontSize: 13,
  color: theme.color.secondary,
});
export const form = style({ display: 'grid', gap: theme.space.medium });
export const field = style({
  display: 'grid',
  gap: theme.space.small,
  fontSize: 13,
  fontWeight: 500,
  color: theme.color.secondary,
});
export const input = style({
  width: '100%',
  minHeight: 44,
  padding: '8px 12px',
  border: `1px solid ${theme.color.line}`,
  borderRadius: 10,
  background: theme.color.surface,
  color: theme.color.text,
  font: 'inherit',
  fontSize: 15,
  fontWeight: 400,
  ':focus-visible': { outline: `2px solid ${theme.color.primary}`, outlineOffset: 2 },
});
export const otp = style([input, { letterSpacing: '0.3em', fontVariantNumeric: 'tabular-nums' }]);
export const submit = style({ width: '100%', minHeight: 48 });
export const alert = style({
  padding: '12px 16px',
  borderRadius: 10,
  fontSize: 13,
  // T-17: design values from packages/tokens only.
  border: `1px solid ${theme.color.line}`,
  background: theme.color.warningSoft,
  color: theme.color.warning,
});
export const info = style([
  alert,
  { borderColor: theme.color.line, background: theme.color.canvas, color: theme.color.secondary },
]);
export const note = style({ fontSize: 12, color: theme.color.muted });
const rotate = keyframes({ to: { transform: 'rotate(360deg)' } });
export const spin = style({ animation: `${rotate} 1.2s linear infinite` });
export const wait = style({
  minHeight: '100dvh',
  display: 'grid',
  placeItems: 'center',
  alignContent: 'center',
  gap: 12,
  color: theme.color.muted,
  fontSize: 13,
});
