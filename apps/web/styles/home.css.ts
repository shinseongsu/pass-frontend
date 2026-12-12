import { globalStyle } from '@vanilla-extract/css';

// Lists of rows (ds-web ListRow inside), the waiting-orders line, the asset mix and the small links.
globalStyle('.row-list', { display: 'grid', gap: 0, margin: 0, padding: 0, listStyle: 'none' });
globalStyle('.row-note', {
  display: 'block',
  fontSize: 13,
  color: 'var(--muted)',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});
globalStyle('.row-link', {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  width: 'fit-content',
  minHeight: 44,
  padding: '0 14px',
  borderRadius: 12,
  background: 'var(--fill)',
  color: 'var(--secondary)',
  fontSize: 15,
  fontWeight: 600,
  textDecoration: 'none',
});
globalStyle('.row-link:hover', { background: 'var(--line)', color: 'var(--ink)' });
globalStyle('.text-link', { width: 'fit-content', fontSize: 15, fontWeight: 600, color: 'var(--primary-text)', textDecoration: 'none' });
globalStyle('.text-button', {
  minHeight: 44,
  padding: '0 4px',
  border: 0,
  background: 'none',
  color: 'var(--primary-text)',
  fontSize: 15,
  fontWeight: 600,
});
globalStyle('.icon-tile', {
  display: 'grid',
  placeItems: 'center',
  width: 40,
  height: 40,
  flexShrink: 0,
  borderRadius: '50%',
  background: 'var(--soft)',
  color: 'var(--primary)',
});
globalStyle('.icon-tile.warn', { background: 'var(--warning-soft)', color: 'var(--warning)' });
globalStyle('.icon-tile.done', { background: 'var(--fill)', color: 'var(--secondary)' });
globalStyle('.pending-line', {
  display: 'flex',
  alignItems: 'center',
  gap: 14,
  padding: '16px 20px',
  color: 'inherit',
  fontSize: 17,
  fontWeight: 700,
  textDecoration: 'none',
});
globalStyle('.pending-line:hover', { background: 'var(--surface)', boxShadow: 'inset 0 0 0 1px var(--line)' });
globalStyle('.pending-text', { flex: 1 });
globalStyle('.pending-chevron', { color: 'var(--muted)' });

globalStyle('.mix-legend', { display: 'grid', gap: 4, margin: 0, padding: 0, listStyle: 'none' });
globalStyle('.mix-legend li', {
  display: 'grid',
  gridTemplateColumns: '10px minmax(0, 1fr) auto auto',
  alignItems: 'center',
  gap: 10,
  minHeight: 36,
  fontSize: 15,
});
globalStyle('.mix-dot', { width: 10, height: 10, borderRadius: '50%' });
globalStyle('.mix-name', { fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' });
globalStyle('.mix-share', { fontWeight: 700 });
globalStyle('.mix-value', { minWidth: 96, textAlign: 'right', color: 'var(--muted)', fontSize: 14 });

// Empty states carry one of our illustrations.
globalStyle('.empty-state', { display: 'grid', justifyItems: 'center', gap: 12, padding: '24px 16px 8px', textAlign: 'center' });
globalStyle('.empty-state.compact', { padding: '8px 0 0' });
globalStyle('.empty-title', { fontSize: 16, fontWeight: 600, color: 'var(--secondary)' });
globalStyle('.illust', { width: 160, height: 120 });
globalStyle('.empty-state.compact .illust', { width: 120, height: 90 });
globalStyle('.il-ground', { fill: 'var(--fill)' });
globalStyle('.il-soft', { fill: 'var(--soft)' });
globalStyle('.il-mid', { fill: '#b9d0fb' });
globalStyle('.il-paper', { fill: 'var(--surface)' });
globalStyle('.il-accent', { fill: 'var(--primary)' });
globalStyle('.il-white', { fill: 'none', stroke: 'var(--surface)', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' });
globalStyle('.il-line', { fill: 'none', stroke: 'var(--line-strong)', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' });
globalStyle('.il-paper.il-line, .il-soft.il-line', { fill: 'var(--surface)' });
globalStyle('.il-soft.il-line', { fill: 'var(--soft)' });
globalStyle('.il-ring', { stroke: 'var(--primary)', strokeWidth: 5, fill: '#ffffffb3' });
globalStyle('.il-accent-line', { fill: 'none', stroke: 'var(--primary)', strokeWidth: 6, strokeLinecap: 'round' });
globalStyle('.il-check', { fill: 'none', stroke: 'var(--primary)', strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round' });
globalStyle('.order-symbol', { color: 'var(--ink)', textDecoration: 'none' });
globalStyle('.order-symbol:hover', { textDecoration: 'underline' });
// A refusal says why and what next in full; it is never cut short.
globalStyle('.row-note.order-why', { whiteSpace: 'normal', color: 'var(--warning)' });
