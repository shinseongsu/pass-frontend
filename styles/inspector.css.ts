import { globalStyle, globalKeyframes } from '@vanilla-extract/css';

globalStyle('.account-workspace', {
  display: 'grid',
  gridTemplateColumns: 'minmax(0,1fr) 292px',
  gap: 20,
  alignItems: 'start',
});
globalStyle('.account-workspace > *', { minWidth: 0 });
globalStyle('.account-content-column', { display: 'grid', gap: 20 });
globalStyle('.account-inspector', { display: 'grid', gap: 16, position: 'sticky', top: 96 });
globalStyle('.holding-detail-panel,.allocation-card', {
  background: 'var(--surface)',
  border: '1px solid var(--line)',
  borderRadius: 16,
  overflow: 'hidden',
});
globalStyle('.detail-panel-heading', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 8,
  padding: 16,
  borderBottom: '1px solid var(--line)',
});
globalStyle('.detail-panel-heading h2', { fontSize: 15, fontWeight: 700 });
globalStyle('.detail-panel-heading > span', { fontSize: 12, color: 'var(--muted)' });
globalStyle('.detail-content', { padding: 16, animation: 'detail-enter 180ms var(--ease)' });
globalStyle('.detail-stock-title', { display: 'flex', alignItems: 'center', gap: 12 });
globalStyle('.detail-stock-title h3', { fontSize: 16, fontWeight: 700 });
globalStyle('.detail-stock-title p', { fontSize: 12, color: 'var(--muted)', marginTop: 4 });
globalStyle('.detail-price', {
  fontSize: 28,
  fontWeight: 700,
  marginTop: 20,
  lineHeight: 1.4,
  letterSpacing: '-0.02em',
});
globalStyle('.detail-change', {
  display: 'flex',
  alignItems: 'center',
  gap: 4,
  fontSize: 13,
  marginTop: 4,
});
globalStyle('.detail-change > span', { fontSize: 12, color: 'var(--muted)', marginLeft: 4 });
globalStyle('.detail-return', {
  display: 'grid',
  gridTemplateColumns: '1fr auto',
  gap: 4,
  padding: 12,
  background: 'var(--bg)',
  borderRadius: 12,
  marginTop: 16,
  fontSize: 13,
});
globalStyle('.detail-return > span:first-child', {
  gridColumn: '1 / -1',
  color: 'var(--secondary)',
  marginBottom: 4,
  fontSize: 12,
});
globalStyle('.detail-return strong', { fontWeight: 700 });
globalStyle('.detail-facts', { display: 'grid', gap: 12, margin: '20px 0 0' });
globalStyle('.detail-facts > div', {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  gap: 12,
  fontSize: 13,
});
globalStyle('.detail-facts dt', { color: 'var(--muted)', flexShrink: 0 });
globalStyle('.detail-facts dd', { margin: 0, textAlign: 'right', fontWeight: 500 });
globalStyle('.detail-caption', {
  display: 'flex',
  alignItems: 'flex-start',
  gap: 4,
  fontSize: 12,
  color: 'var(--muted)',
  marginTop: 16,
});
globalStyle('.detail-empty', {
  display: 'grid',
  placeItems: 'center',
  padding: 24,
  minHeight: 200,
  fontSize: 13,
  color: 'var(--muted)',
  textAlign: 'center',
});
globalStyle('.holding-sheet', {
  padding: 0,
  border: 0,
  width: 'min(480px,calc(100% - 32px))',
  maxHeight: 'calc(100dvh - 32px)',
  borderRadius: 20,
  color: 'var(--ink)',
  background: 'var(--surface)',
  overflowY: 'auto',
});
globalStyle('.holding-sheet::backdrop', { background: '#20252d66' });
globalStyle('.holding-sheet[open]', { animation: 'detail-enter 200ms var(--ease)' });
globalStyle('.account-inspector', { '@media': { '(max-width:1279px)': { display: 'none' } } });
globalStyle('.account-workspace', {
  '@media': { '(max-width:1279px)': { gridTemplateColumns: 'minmax(0,1fr)' } },
});
globalStyle('.holding-sheet', {
  '@media': {
    '(max-width:600px)': {
      inset: 'auto 0 0',
      margin: 0,
      width: '100%',
      borderRadius: '20px 20px 0 0',
    },
  },
});
globalKeyframes('detail-enter', {
  from: { opacity: 0, transform: 'translateY(8px)' },
  to: { opacity: 1, transform: 'translateY(0)' },
});
