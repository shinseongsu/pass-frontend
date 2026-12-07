import { globalStyle } from '@vanilla-extract/css';

globalStyle('.table-scroll', { overflowX: 'auto' });
globalStyle('table', { width: '100%', borderCollapse: 'collapse', whiteSpace: 'nowrap' });
globalStyle('th', {
  textAlign: 'right',
  fontSize: 12,
  fontWeight: 400,
  color: 'var(--muted)',
  padding: '12px 10px',
  borderBlock: '1px solid var(--line)',
  background: 'var(--bg)',
});
globalStyle('td', {
  padding: '18px 10px',
  textAlign: 'right',
  fontSize: 14,
  borderBottom: '1px solid var(--line)',
  lineHeight: 1.5,
});
globalStyle('th:first-child,td:first-child', { paddingLeft: 24, textAlign: 'left' });
globalStyle('th:first-child', { minWidth: 184 });
globalStyle('th:last-child,td:last-child', { paddingRight: 24 });
globalStyle('tbody tr:last-child td', { borderBottom: 0 });
globalStyle('tbody tr:hover', { background: '#f8faff' });
globalStyle('.stock-title', { display: 'flex', alignItems: 'center' });
globalStyle('.stock-title strong', {
  display: 'block',
  maxWidth: 200,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  fontSize: 14,
  fontWeight: 500,
  color: 'var(--ink)',
});
globalStyle('.stock-title span', {
  display: 'block',
  marginTop: 4,
  fontSize: 12,
  color: 'var(--muted)',
});
globalStyle('.cell-caption', {
  display: 'block',
  marginTop: 4,
  color: 'var(--muted)',
  fontSize: 12,
});
globalStyle('.cell-caption.positive', { color: 'var(--red)' });
globalStyle('.cell-caption.negative', { color: 'var(--blue)' });
globalStyle('.emphasis', { fontWeight: 500 });
globalStyle('.table-rate', { fontSize: 14, fontWeight: 500 });
