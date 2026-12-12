import { style } from '@vanilla-extract/css';
import { breakpoint } from '@pass/tokens';
import { theme } from '@pass/ds-web/theme.css';
import { ease } from './global.css';

const narrow = `(max-width:${breakpoint.tablet}px)`;

export const shell = style({
  display: 'grid',
  gridTemplateColumns: '248px minmax(0, 1fr)',
  minHeight: '100vh',
  '@media': {
    [narrow]: { gridTemplateColumns: 'minmax(0, 1fr)', gridTemplateRows: 'auto 1fr' },
  },
});
export const sidebar = style({
  minWidth: 0,
  borderRight: `1px solid ${theme.color.line}`,
  background: theme.color.surface,
  padding: `${theme.space.large} ${theme.space.medium}`,
  '@media': {
    [narrow]: {
      borderRight: 0,
      borderBottom: `1px solid ${theme.color.line}`,
      padding: theme.space.medium,
    },
  },
});
export const brand = style({
  display: 'flex',
  alignItems: 'baseline',
  gap: theme.space.small,
  padding: `0 ${theme.space.small}`,
  marginBottom: theme.space.large,
  fontSize: 16,
  fontWeight: 600,
  color: theme.color.text,
  textDecoration: 'none',
  '@media': { [narrow]: { marginBottom: theme.space.medium } },
});
export const brandNote = style({ color: theme.color.muted, fontSize: 12, fontWeight: 500 });
export const nav = style({
  display: 'grid',
  gap: 2,
  padding: 0,
  listStyle: 'none',
  '@media': { [narrow]: { display: 'flex', overflowX: 'auto', gap: theme.space.xs } },
});
export const link = style({
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  minHeight: 36,
  padding: `0 ${theme.space.small}`,
  borderRadius: theme.radius.control,
  color: theme.color.secondary,
  whiteSpace: 'nowrap',
  transition: `background ${ease}, color ${ease}`,
  ':hover': { background: theme.color.canvas, color: theme.color.text },
});
export const active = style({
  background: theme.color.primarySoft,
  color: theme.color.primary,
  fontWeight: 500,
  ':hover': { background: theme.color.primarySoft, color: theme.color.primary },
});
export const main = style({
  display: 'grid',
  alignContent: 'start',
  gap: theme.space.large,
  width: '100%',
  maxWidth: 1120,
  padding: `${theme.space.xlarge} ${theme.space.xlarge} 48px`,
  '@media': { [narrow]: { padding: `${theme.space.large} ${theme.space.medium}` } },
});
export const operator = style({
  display: 'flex',
  alignItems: 'center',
  gap: theme.space.small,
  marginTop: theme.space.large,
  padding: `${theme.space.medium} ${theme.space.small} 0`,
  borderTop: `1px solid ${theme.color.line}`,
  color: theme.color.secondary,
  fontSize: 13,
  '@media': { [narrow]: { marginTop: theme.space.small, paddingTop: theme.space.small } },
});
export const operatorName = style({
  flex: 1,
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});
export const logout = style({
  display: 'flex',
  alignItems: 'center',
  gap: theme.space.xs,
  minHeight: 32,
  padding: `0 ${theme.space.small}`,
  border: 0,
  borderRadius: theme.radius.control,
  background: 'transparent',
  color: theme.color.secondary,
  font: 'inherit',
  cursor: 'pointer',
  ':hover': { background: theme.color.canvas, color: theme.color.text },
});
