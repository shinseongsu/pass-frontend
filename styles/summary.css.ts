import { globalStyle } from '@vanilla-extract/css';

globalStyle('.summary-grid', {
  display: 'grid',
  gridTemplateColumns: '1.4fr 1.15fr 1fr 1fr',
  gap: 16,
  marginBottom: 20,
});
globalStyle('.summary-card', {
  padding: 20,
  minWidth: 0,
  position: 'relative',
  border: '1px solid var(--line)',
  borderRadius: 16,
  background: 'var(--surface)',
});
globalStyle('.card-label', {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 8,
  color: 'var(--secondary)',
  fontSize: 13,
  marginBottom: 20,
});
globalStyle('.card-label svg', { color: 'var(--muted)' });
globalStyle('.card-value', {
  fontSize: 24,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  whiteSpace: 'nowrap',
});
globalStyle('.hero-value', {
  fontSize: 30,
  fontWeight: 500,
  lineHeight: 1.12,
  letterSpacing: '-0.02em',
  whiteSpace: 'nowrap',
});
globalStyle('.featured', {
  background: 'var(--primary)',
  borderColor: 'var(--primary)',
  color: 'white',
});
globalStyle('.featured .card-label,.featured .card-label svg,.featured .card-foot', {
  color: '#edf3ff',
});
globalStyle('.card-foot', {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  marginTop: 16,
  color: 'var(--muted)',
  fontSize: 12,
});
globalStyle('.rate-badge', {
  fontSize: 13,
  fontWeight: 500,
  whiteSpace: 'nowrap',
  padding: '2px 6px',
  borderRadius: 4,
  background: 'var(--bg)',
});
globalStyle('.rate-badge.positive', { background: '#fff0f1' });
globalStyle('.rate-badge.negative', { background: '#edf3fc' });
globalStyle('.value-unit', {
  fontSize: 14,
  color: 'var(--secondary)',
  fontWeight: 400,
  marginLeft: 4,
});
