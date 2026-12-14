import { style } from '@vanilla-extract/css';
import { theme } from '@pass/ds-web/theme.css';
import { input } from './panel.css';

// Customer lookups: one quiet filter row, the reason bar on top, and a member header with plain facts.
export const filters = style({ display: 'flex', flexWrap: 'wrap', alignItems: 'end', gap: 12 });
export const short = style([input, { width: 140 }]);
export const medium = style([input, { width: 220 }]);
export const wide = style([input, { width: 320 }]);
export const reasonBar = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 12,
  padding: '12px 16px',
  borderRadius: 12,
  background: theme.color.fill,
  fontSize: 13,
});
export const reasonText = style({ fontWeight: 500 });
export const head = style({ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 });
export const links = style({ display: 'flex', gap: 16, fontSize: 13 });
export const link = style({ color: theme.color.primaryText, ':hover': { textDecoration: 'underline' } });
export const rowButton = style({
  font: 'inherit',
  color: theme.color.primaryText,
  background: 'none',
  border: 0,
  padding: 0,
  cursor: 'pointer',
  ':hover': { textDecoration: 'underline' },
});
export const more = style({ padding: '12px 0', textAlign: 'center' });
export const selected = style({ background: theme.color.fill });
export const account = style({
  display: 'grid',
  gap: 12,
  paddingBottom: 20,
  borderBottom: `1px solid ${theme.color.line}`,
});
