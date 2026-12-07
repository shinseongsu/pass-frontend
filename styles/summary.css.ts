import { globalStyle } from '@vanilla-extract/css';

globalStyle('.summary-grid', {
  display: 'grid',
  gridTemplateColumns: '1.5fr 1.2fr 1fr 1fr',
  background: 'var(--surface)',
  border: '1px solid var(--line)',
  borderRadius: 12,
  marginBottom: 32,
  overflow: 'hidden',
});
globalStyle('.summary-card', { padding: '24px', minWidth: 0, position: 'relative' });
globalStyle('.summary-card + .summary-card', { borderLeft: '1px solid var(--line)' });
globalStyle('.card-label', { color: 'var(--secondary)', fontSize: 13, marginBottom: 16 });
globalStyle('.card-value', {
  fontSize: 24,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  whiteSpace: 'nowrap',
});
globalStyle('.hero-value', {
  fontSize: 32,
  fontWeight: 500,
  lineHeight: 1.05,
  letterSpacing: '-0.02em',
  whiteSpace: 'nowrap',
});
globalStyle('.featured', { background: '#fcfcfd' });
globalStyle('.card-foot', {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  marginTop: 16,
  color: 'var(--muted)',
  fontSize: 12,
});
globalStyle('.rate-badge', { fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap' });
globalStyle('.value-unit', {
  fontSize: 14,
  color: 'var(--secondary)',
  fontWeight: 400,
  marginLeft: 4,
});
