import { style } from '@vanilla-extract/css';
import { typography } from '@pass/tokens';
import { theme } from '@pass/ds-web/theme.css';

export const header = style({ display: 'grid', gap: theme.space.small });
export const titleRow = style({ display: 'flex', alignItems: 'center', gap: 12 });
export const title = style({ fontSize: typography.size.heading, fontWeight: 600, lineHeight: 1.3 });
export const lead = style({ color: theme.color.secondary, maxWidth: 720 });
export const card = style({
  display: 'grid',
  gap: theme.space.medium,
  padding: theme.space.large,
  border: `1px solid ${theme.color.line}`,
  borderRadius: theme.radius.card,
  background: theme.color.surface,
});
export const cardTitle = style({ fontSize: 15, fontWeight: 600 });
export const facts = style({
  display: 'grid',
  gridTemplateColumns: 'max-content 1fr',
  gap: `${theme.space.small} ${theme.space.large}`,
  margin: 0,
});
export const term = style({ color: theme.color.muted });
export const detail = style({ margin: 0 });
export const apiList = style({ display: 'grid', gap: 6, padding: 0, listStyle: 'none' });
export const api = style({
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: typography.size.caption,
  color: theme.color.secondary,
});
export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
  padding: 0,
  listStyle: 'none',
  gap: theme.space.medium,
});
export const tile = style({
  height: '100%',
  display: 'grid',
  gap: 6,
  padding: 20,
  border: `1px solid ${theme.color.line}`,
  borderRadius: theme.radius.card,
  background: theme.color.surface,
  ':hover': { borderColor: theme.color.disabled },
});
export const tileTitle = style({ fontWeight: 500 });
export const tileText = style({ color: theme.color.muted, fontSize: typography.size.body });
