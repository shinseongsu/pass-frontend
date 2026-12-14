import { style, styleVariants } from '@vanilla-extract/css';
import { typography } from '@pass/tokens';
import { theme } from '@pass/ds-web/theme.css';

// Admin panels: quiet tables and one small form per action. Color only for state (on, held, unreachable).
export const stack = style({ display: 'grid', gap: theme.space.large });
export const card = style({
  display: 'grid',
  gap: theme.space.medium,
  padding: theme.space.large,
  border: `1px solid ${theme.color.line}`,
  borderRadius: theme.radius.card,
  background: theme.color.surface,
  minWidth: 0,
});
export const cardHead = style({ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 });
export const cardTitle = style({ fontSize: 15, fontWeight: 600 });
export const meta = style({ color: theme.color.muted, fontSize: typography.size.caption });
export const table = style({ width: '100%', borderCollapse: 'collapse', fontSize: 13 });
export const th = style({
  textAlign: 'left',
  fontWeight: 500,
  color: theme.color.muted,
  padding: '8px 12px 8px 0',
  borderBottom: `1px solid ${theme.color.line}`,
  whiteSpace: 'nowrap',
});
export const thNum = style([th, { textAlign: 'right', paddingRight: 12 }]);
export const td = style({ padding: '12px 12px 12px 0', borderBottom: `1px solid ${theme.color.line}`, verticalAlign: 'top' });
export const num = style([td, { textAlign: 'right', fontVariantNumeric: 'tabular-nums' }]);
export const mono = style({ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 12 });
export const empty = style({ color: theme.color.muted, fontSize: 13 });
export const scroll = style({ overflowX: 'auto' });
export const form = style({ display: 'flex', flexWrap: 'wrap', alignItems: 'end', gap: 12 });
export const field = style({ display: 'grid', gap: 6, fontSize: 12, color: theme.color.secondary, fontWeight: 500 });
export const input = style({
  minHeight: 40,
  minWidth: 0,
  padding: '8px 12px',
  border: `1px solid ${theme.color.lineStrong}`,
  borderRadius: 10,
  background: theme.color.surface,
  color: theme.color.text,
  font: 'inherit',
  fontSize: 14,
  ':focus-visible': { outline: `2px solid ${theme.color.primary}`, outlineOffset: 2 },
});
export const reasonInput = style([input, { width: 280 }]);
export const otpInput = style([input, { width: 120, letterSpacing: '0.2em' }]);
export const message = styleVariants({
  error: { fontSize: 13, color: theme.color.warning, background: theme.color.warningSoft, padding: '8px 12px', borderRadius: 8 },
  done: { fontSize: 13, color: theme.color.secondary, background: theme.color.fill, padding: '8px 12px', borderRadius: 8 },
});
export const dot = style({ width: 8, height: 8, borderRadius: 999, display: 'inline-block', marginRight: 8 });
export const tone = styleVariants({
  good: { background: theme.color.ok },
  bad: { background: theme.color.warning },
  idle: { background: theme.color.lineStrong },
});
export const big = style({ fontSize: 22, fontWeight: 600, display: 'flex', alignItems: 'center' });
export const facts = style({
  display: 'grid',
  gridTemplateColumns: 'max-content 1fr',
  gap: `${theme.space.small} ${theme.space.large}`,
  margin: 0,
  fontSize: 13,
});
export const term = style({ color: theme.color.muted });
export const detail = style({ margin: 0 });
