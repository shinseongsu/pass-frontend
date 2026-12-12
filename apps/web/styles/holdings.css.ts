import { globalStyle } from '@vanilla-extract/css';

// Holdings: a heading row with its filters, then a borderless table (rows on phones).
globalStyle('.holdings-section', { display: 'grid', gap: 16, alignContent: 'start' });
globalStyle('.holdings-heading', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 16,
  flexWrap: 'wrap',
});
globalStyle('.table-toolbar', { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' });
globalStyle('.filter-tabs', { display: 'flex', gap: 4 });
globalStyle('.filter-tabs button', {
  minHeight: 36,
  padding: '0 12px',
  border: 0,
  borderRadius: 8,
  background: 'transparent',
  color: 'var(--muted)',
  fontSize: 14,
});
globalStyle('.filter-tabs button[aria-pressed="true"]', {
  background: 'var(--bg)',
  color: 'var(--ink)',
  fontWeight: 600,
});
globalStyle('.table-toolbar select, .search-input', {
  minHeight: 36,
  border: '1px solid var(--line)',
  borderRadius: 8,
  background: 'var(--surface)',
  fontSize: 14,
});
globalStyle('.table-toolbar select', { padding: '0 8px', color: 'var(--ink)' });
globalStyle('.search-input', {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '0 8px 0 12px',
  color: 'var(--muted)',
});
globalStyle('.search-input:focus-within', { outline: '2px solid var(--primary)', outlineOffset: 2 });
globalStyle('.search-input input', { width: 160, border: 0, outline: 'none', background: 'none' });
globalStyle('.search-input button', { border: 0, background: 'none', color: 'var(--muted)' });
globalStyle('.table-toolbar', {
  '@media': { '(max-width:600px)': { width: '100%' } },
});
globalStyle('.search-input', { '@media': { '(max-width:600px)': { flexBasis: '100%' } } });
globalStyle('.search-input input', { '@media': { '(max-width:600px)': { width: '100%' } } });

globalStyle('.table-scroll', { overflowX: 'auto' });
globalStyle('.holdings-table', { width: '100%', borderCollapse: 'collapse', fontSize: 15 });
globalStyle('.holdings-table th', {
  padding: '8px 12px',
  fontSize: 13,
  fontWeight: 400,
  color: 'var(--muted)',
  textAlign: 'right',
  borderBottom: '1px solid var(--line)',
  whiteSpace: 'nowrap',
});
globalStyle('.holdings-table td', {
  padding: '16px 12px',
  textAlign: 'right',
  verticalAlign: 'top',
  whiteSpace: 'nowrap',
});
globalStyle('.holdings-table th:first-child, .holdings-table td:first-child', {
  textAlign: 'left',
  paddingLeft: 0,
});
globalStyle('.holdings-table tbody tr', { cursor: 'pointer' });
globalStyle('.holdings-table tbody tr:hover, .holdings-table tr[data-selected="true"]', {
  background: 'var(--bg)',
});
globalStyle('.holdings-table .emphasis', { fontWeight: 600 });
globalStyle('.cell-caption', { display: 'block', fontSize: 13, color: 'var(--muted)' });
globalStyle('.cell-caption.positive', { color: 'var(--red)' });
globalStyle('.cell-caption.negative', { color: 'var(--blue)' });
globalStyle('.stock-select', {
  display: 'grid',
  padding: 0,
  border: 0,
  background: 'none',
  textAlign: 'left',
});
globalStyle('.stock-select strong', { fontSize: 15, fontWeight: 500 });
globalStyle('.stock-select span', { fontSize: 13, color: 'var(--muted)' });

globalStyle('.mobile-holdings', { display: 'none', listStyle: 'none', margin: 0, padding: 0 });
globalStyle('.mobile-stock', {
  width: '100%',
  display: 'flex',
  justifyContent: 'space-between',
  gap: 12,
  padding: '16px 0',
  border: 0,
  background: 'none',
  textAlign: 'left',
});
globalStyle('.mobile-stock-name, .mobile-stock-value', { display: 'grid', gap: 2 });
globalStyle('.mobile-stock-value', { textAlign: 'right' });
globalStyle('.mobile-stock strong', { fontSize: 16, fontWeight: 500 });
globalStyle('.mobile-stock span span', { fontSize: 13 });
globalStyle('.mobile-stock-name > span', { fontSize: 13, color: 'var(--muted)' });
globalStyle('.table-scroll', { '@media': { '(max-width:720px)': { display: 'none' } } });
globalStyle('.mobile-holdings', { '@media': { '(max-width:720px)': { display: 'block' } } });

globalStyle('.list-state', {
  display: 'grid',
  justifyItems: 'center',
  gap: 8,
  padding: '48px 16px',
  textAlign: 'center',
  color: 'var(--muted)',
  fontSize: 14,
});
globalStyle('.list-state strong', { fontSize: 15, fontWeight: 500, color: 'var(--secondary)' });
globalStyle('.skeleton-rows', { width: '100%', display: 'grid', gap: 12, marginTop: 16 });
globalStyle('.skeleton-rows > div', { height: 16 });
globalStyle('.text-button', {
  minHeight: 36,
  padding: '0 12px',
  border: 0,
  borderRadius: 8,
  background: 'var(--bg)',
  color: 'var(--primary)',
  fontSize: 14,
});
