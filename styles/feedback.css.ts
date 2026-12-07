import { globalStyle, globalKeyframes } from '@vanilla-extract/css';

globalStyle('.error-banner', {
  display: 'flex',
  alignItems: 'flex-start',
  gap: 12,
  marginBottom: 24,
  padding: 20,
  border: '1px solid #e4d4bb',
  borderRadius: 12,
  background: '#fffcf7',
  color: '#875819',
});
globalStyle('.error-banner > svg', { marginTop: 4 });
globalStyle('.error-banner > div', { flex: 1, minWidth: 0 });
globalStyle('.error-banner strong', { fontSize: 14, fontWeight: 500 });
globalStyle('.error-banner p', { color: 'var(--secondary)', fontSize: 13, marginTop: 4 });
globalStyle('.error-banner button', { flexShrink: 0 });
globalStyle('.error-details', { fontSize: 12, color: 'var(--muted)', marginTop: 12 });
globalStyle('.error-details summary', { cursor: 'pointer', width: 'fit-content' });
globalStyle('.request-id', {
  display: 'block',
  fontFamily: 'ui-monospace, monospace',
  fontSize: 12,
  marginTop: 8,
  wordBreak: 'break-all',
});
globalStyle('.loading-state,.empty-state', {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: 240,
  padding: '40px 24px',
  textAlign: 'center',
  color: 'var(--muted)',
});
globalStyle('.loading-state strong,.empty-state strong', {
  fontSize: 14,
  fontWeight: 500,
  color: 'var(--secondary)',
  marginTop: 16,
});
globalStyle('.loading-state p,.empty-state p', { marginTop: 8, fontSize: 13 });
globalStyle('.empty-icon', {
  display: 'grid',
  placeItems: 'center',
  width: 40,
  height: 40,
  background: 'var(--bg)',
  borderRadius: 12,
});
globalStyle('.text-button', {
  marginTop: 16,
  padding: '8px 16px',
  minHeight: 40,
  border: '1px solid var(--line)',
  borderRadius: 8,
  color: 'var(--primary)',
  background: 'var(--surface)',
  fontSize: 13,
});
globalStyle('.skeleton', { background: '#e8ecf0', borderRadius: 4 });
globalStyle('.skeleton-value', { height: 32, maxWidth: 160 });
globalStyle('.skeleton-rows', { width: '80%', display: 'grid', gap: 12, marginTop: 24 });
globalStyle('.skeleton-rows > div', { height: 12 });
globalStyle('.spinning', { animation: 'spin 1.2s linear infinite' });
globalKeyframes('spin', { to: { transform: 'rotate(360deg)' } });
