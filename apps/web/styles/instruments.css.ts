import { globalStyle } from '@vanilla-extract/css';

// Instrument finder: one big search field, results as rows with faces, market status beside them.
globalStyle('.finder-column', { display: 'grid', gap: 16, '@media': { '(max-width:720px)': { gap: 12 } } });
globalStyle('.finder-search', {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  minHeight: 60,
  padding: '0 20px',
  borderRadius: 16,
  background: 'var(--surface)',
  color: 'var(--muted)',
  border: '2px solid transparent',
});
globalStyle('.finder-search:focus-within', { borderColor: 'var(--primary)' });
globalStyle('.finder-search svg.lucide', { width: 22, height: 22 });
globalStyle('.finder-search input', {
  flex: 1,
  minWidth: 0,
  border: 0,
  outline: 'none',
  background: 'none',
  fontSize: 18,
  fontWeight: 600,
  color: 'var(--ink)',
});
globalStyle('.finder-search input::placeholder', { color: 'var(--muted)', fontWeight: 500 });
globalStyle('.fact-list', { display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '8px 16px', margin: 0, fontSize: 14 });
globalStyle('.fact-list dt', { color: 'var(--muted)' });
globalStyle('.fact-list dd', { margin: 0 });
globalStyle('.tick-table', { width: '100%', borderCollapse: 'collapse', fontSize: 14 });
globalStyle('.tick-table caption', { textAlign: 'left', marginBottom: 8, color: 'var(--secondary)', fontWeight: 600 });
globalStyle('.tick-table th', {
  textAlign: 'left',
  fontWeight: 500,
  color: 'var(--muted)',
  padding: '8px 0',
  borderBottom: '1px solid var(--line)',
});
globalStyle('.tick-table td', { padding: '8px 0', borderBottom: '1px solid var(--line)' });
globalStyle('.tick-table td:last-child, .tick-table th:last-child', { textAlign: 'right' });

// The broker screen's quote block (key owner only).
globalStyle('.quote-block', { display: 'grid', gap: 4, paddingBottom: 16, borderBottom: '1px solid var(--line)' });
globalStyle('.quote-price', { margin: 0, fontSize: 28, fontWeight: 700 });
globalStyle('.quote-change', { margin: 0, fontSize: 15, fontWeight: 600 });
globalStyle('.quote-source', { margin: 0, fontSize: 13, color: 'var(--muted)' });
globalStyle('.quote-error', { margin: 0, fontSize: 13, color: 'var(--muted)' });
// A quote that cannot be trusted right now (STALE, CLOSED, DELAYED): said in words, not only by color.
globalStyle('.quote-flag', {
  margin: 0,
  justifySelf: 'start',
  padding: '2px 8px',
  borderRadius: 6,
  fontSize: 13,
  fontWeight: 600,
  color: 'var(--ink)',
  background: 'var(--fill)',
});
