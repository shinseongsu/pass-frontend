import { globalStyle } from '@vanilla-extract/css';

globalStyle('.holdings-section', {
  background: 'var(--surface)',
  border: '1px solid var(--line)',
  borderRadius: 12,
  overflow: 'hidden',
});
globalStyle('.holdings-heading', {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 16,
  padding: '24px 24px 16px',
});
globalStyle('.holdings-heading h2', {
  display: 'flex',
  alignItems: 'baseline',
  gap: 8,
  fontSize: 18,
  fontWeight: 700,
});
globalStyle('.count-badge', { fontSize: 14, fontWeight: 400, color: 'var(--muted)' });
globalStyle('.updated-at', { fontSize: 12, color: 'var(--muted)', whiteSpace: 'nowrap' });
globalStyle('.table-toolbar', {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 16,
  padding: '0 24px 16px',
});
globalStyle('.filter-tabs', { display: 'flex', gap: 4 });
globalStyle('.filter-tabs button', {
  minHeight: 36,
  padding: '8px 12px',
  border: 0,
  borderRadius: 8,
  fontSize: 13,
  background: 'none',
  color: 'var(--secondary)',
  whiteSpace: 'nowrap',
});
globalStyle('.filter-tabs button:hover', { background: 'var(--bg)' });
globalStyle('.filter-tabs button.active', {
  color: 'var(--ink)',
  background: '#eef0f3',
  fontWeight: 500,
});
globalStyle('.search-input', {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  width: 224,
  minHeight: 40,
  padding: '8px 12px',
  borderRadius: 8,
  border: '1px solid var(--line)',
  color: 'var(--muted)',
});
globalStyle('.search-input:focus-within', {
  outline: '2px solid var(--primary)',
  outlineOffset: 2,
});
globalStyle('.search-input input', {
  width: '100%',
  minWidth: 0,
  fontSize: 13,
  border: 0,
  outline: 'none',
  background: 'none',
});
globalStyle('.search-input input::placeholder', { color: 'var(--muted)' });
globalStyle('.search-input button', {
  border: 0,
  padding: 0,
  background: 'none',
  color: 'var(--secondary)',
});
globalStyle('.table-footer', {
  display: 'flex',
  justifyContent: 'space-between',
  gap: 16,
  padding: '12px 24px',
  borderTop: '1px solid var(--line)',
  color: 'var(--muted)',
  fontSize: 12,
});
