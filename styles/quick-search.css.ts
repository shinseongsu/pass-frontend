import { globalStyle } from '@vanilla-extract/css';

globalStyle('.quick-search-trigger', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  minHeight: 40,
  padding: '8px 12px',
  border: '1px solid var(--line)',
  background: 'var(--bg)',
  borderRadius: 10,
  fontSize: 13,
  color: 'var(--muted)',
  whiteSpace: 'nowrap',
});
globalStyle('.quick-search-trigger:hover', { background: 'var(--soft)', color: 'var(--primary)' });
globalStyle('kbd', {
  display: 'inline-grid',
  placeItems: 'center',
  minWidth: 20,
  height: 24,
  padding: '0 4px',
  borderRadius: 4,
  background: '#e9edf2',
  font: '12px inherit',
  color: 'var(--secondary)',
});
globalStyle('.quick-search-dialog', {
  width: 'min(620px,calc(100% - 32px))',
  maxHeight: 'calc(100dvh - 96px)',
  inset: '64px 0 auto',
  margin: '0 auto',
  padding: 0,
  border: '1px solid var(--line)',
  borderRadius: 20,
  background: 'var(--surface)',
  color: 'var(--ink)',
  boxShadow: '0 20px 64px #20252d26',
  overflow: 'hidden',
});
globalStyle('.quick-search-dialog::backdrop', { background: '#20252d66' });
globalStyle('.quick-search-dialog[open]', { animation: 'detail-enter 180ms var(--ease)' });
globalStyle('.quick-search-field', {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  margin: 12,
  paddingLeft: 12,
  borderRadius: 12,
  background: 'var(--bg)',
  color: 'var(--muted)',
});
globalStyle('.quick-search-field input', {
  width: '100%',
  minWidth: 0,
  minHeight: 48,
  border: 0,
  outline: 'none',
  background: 'none',
  fontSize: 15,
  color: 'var(--ink)',
});
globalStyle('.quick-search-field:focus-within', {
  outline: '2px solid var(--primary)',
  outlineOffset: 0,
});
globalStyle('.quick-results-heading', {
  display: 'flex',
  justifyContent: 'space-between',
  margin: '20px 24px 12px',
  fontSize: 13,
  color: 'var(--secondary)',
});
globalStyle('.quick-results-heading > span', { color: 'var(--muted)' });
globalStyle('.quick-results', {
  padding: '0 12px',
  overflowY: 'auto',
  maxHeight: 'min(440px,calc(100dvh - 280px))',
});
globalStyle('.quick-results button', {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  width: '100%',
  minHeight: 72,
  border: 0,
  background: 'none',
  borderRadius: 12,
  padding: 12,
  textAlign: 'left',
});
globalStyle('.quick-results button:hover,.quick-results button[aria-selected=true]', {
  background: 'var(--soft)',
});
globalStyle('.quick-result-name', { flex: 1, minWidth: 0 });
globalStyle('.quick-result-name strong', { display: 'block', fontWeight: 500, fontSize: 14 });
globalStyle('.quick-result-name > span', {
  display: 'block',
  color: 'var(--muted)',
  fontSize: 12,
  marginTop: 4,
});
globalStyle('.quick-result-price', { fontSize: 14, textAlign: 'right' });
globalStyle('.quick-result-price > span', { display: 'block', fontSize: 12, marginTop: 4 });
globalStyle('.quick-search-empty', {
  minHeight: 180,
  padding: '48px 24px',
  textAlign: 'center',
  color: 'var(--muted)',
  fontSize: 14,
});
globalStyle('.quick-search-footer', {
  display: 'flex',
  alignItems: 'center',
  gap: 24,
  padding: '16px 24px',
  marginTop: 12,
  borderTop: '1px solid var(--line)',
  color: 'var(--muted)',
  fontSize: 12,
});
globalStyle('.quick-search-footer > span', { display: 'flex', alignItems: 'center', gap: 4 });
globalStyle('.quick-search-footer svg', { width: 16, height: 16 });
globalStyle('.quick-search-trigger > span,.quick-search-trigger > kbd', {
  '@media': { '(max-width:1279px)': { display: 'none' } },
});
globalStyle('.quick-search-trigger', {
  '@media': {
    '(max-width:900px)': {
      gridColumn: 2,
      gridRow: 1,
      width: 40,
      padding: 8,
      justifyContent: 'center',
    },
  },
});
globalStyle('.quick-search-dialog', {
  '@media': { '(max-width:600px)': { inset: '16px 0 auto', maxHeight: 'calc(100dvh - 32px)' } },
});
globalStyle('.quick-search-footer', {
  '@media': { '(max-width:400px)': { gap: 12, padding: 16 } },
});
