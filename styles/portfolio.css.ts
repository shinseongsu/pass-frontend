import { globalStyle } from '@vanilla-extract/css';

globalStyle('.portfolio-filters', {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  margin: '0 0 20px',
});
globalStyle('.portfolio-filters button', {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  border: '1px solid var(--line)',
  borderRadius: 12,
  padding: '12px 16px',
  minHeight: 44,
  color: 'var(--secondary)',
  background: 'var(--surface)',
  fontSize: 13,
});
globalStyle('.portfolio-filters button.active', {
  borderColor: '#b9cff3',
  background: 'var(--soft)',
  color: 'var(--primary)',
});
globalStyle('.portfolio-filters strong', { fontWeight: 700, marginLeft: 4 });
globalStyle('.portfolio-filters button:not(:disabled):hover', { background: 'var(--soft)' });
globalStyle('.portfolio-filters button:active:not(:disabled)', { transform: 'scale(0.98)' });
globalStyle('.holdings-tools', { display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 });
globalStyle('.holdings-tools select', {
  border: '1px solid var(--line)',
  borderRadius: 8,
  background: 'var(--surface)',
  color: 'var(--secondary)',
  padding: '8px',
  minHeight: 40,
  maxWidth: 144,
  font: 'inherit',
  fontSize: 12,
});
globalStyle('.holdings-tools .search-input', { width: 192 });
globalStyle('.stock-select', {
  border: 0,
  background: 'none',
  padding: 0,
  textAlign: 'left',
  gap: 12,
  maxWidth: '100%',
});
globalStyle('.holding-symbol,.stock-title .holding-symbol', {
  display: 'grid',
  placeItems: 'center',
  flexShrink: 0,
  width: 36,
  height: 36,
  borderRadius: 12,
  background: 'var(--soft)',
  color: 'var(--primary)',
  margin: 0,
  fontSize: 14,
  fontWeight: 700,
});
globalStyle('tbody tr', { cursor: 'pointer', transition: 'background 160ms var(--ease)' });
globalStyle('tbody tr[data-selected=true]', { background: '#f0f5ff' });
globalStyle('tbody tr[data-selected=true] td:first-child', {
  boxShadow: 'inset 3px 0 var(--primary)',
});
globalStyle('tbody tr:hover', { background: '#edf3fc' });
globalStyle('.allocation-card', { padding: 16 });
globalStyle('.allocation-card h2', {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 8,
  fontSize: 15,
  fontWeight: 700,
  marginBottom: 16,
});
globalStyle('.allocation-card h2 > span', { fontSize: 12, fontWeight: 400, color: 'var(--muted)' });
globalStyle('.allocation-item', {
  display: 'block',
  width: '100%',
  border: 0,
  background: 'none',
  borderRadius: 8,
  padding: '8px 0',
  textAlign: 'left',
});
globalStyle('.allocation-item > span:first-child', {
  display: 'flex',
  justifyContent: 'space-between',
  gap: 12,
  fontSize: 13,
  marginBottom: 8,
});
globalStyle('.allocation-item strong', { fontWeight: 500 });
globalStyle('.allocation-track', {
  display: 'block',
  height: 6,
  borderRadius: 4,
  overflow: 'hidden',
  background: '#eef0f3',
});
globalStyle('.allocation-track i', {
  display: 'block',
  height: '100%',
  width: '100%',
  background: '#a6b7d1',
  transformOrigin: 'left',
  transition: 'transform 220ms var(--ease)',
});
globalStyle('.allocation-item[data-selected=true] i', { background: 'var(--primary)' });
globalStyle('.allocation-item:hover > span:first-child', { color: 'var(--primary)' });
globalStyle('.allocation-card > p', { marginTop: 16, color: 'var(--muted)', fontSize: 12 });
globalStyle('.portfolio-filters', { '@media': { '(max-width:900px)': { gap: 8 } } });
globalStyle('.portfolio-filters button', {
  '@media': {
    '(max-width:900px)': {
      flex: 1,
      gap: 4,
      justifyContent: 'center',
      padding: '10px 8px',
      fontSize: 12,
    },
  },
});
globalStyle('.portfolio-filters button svg', {
  '@media': { '(max-width:360px)': { display: 'none' } },
});
globalStyle('.holdings-tools', {
  '@media': { '(max-width:900px)': { width: '100%', flexWrap: 'wrap' } },
});
globalStyle('.holdings-tools select', {
  '@media': { '(max-width:900px)': { width: '100%', maxWidth: 'none' } },
});
globalStyle('.holdings-tools .search-input', {
  '@media': { '(max-width:900px)': { width: '100%' } },
});
globalStyle('.mobile-stock .stock-title strong', {
  '@media': { '(max-width:400px)': { maxWidth: 108 } },
});
globalStyle('.mobile-stock .holding-symbol', {
  '@media': { '(max-width:360px)': { width: 28, height: 28, borderRadius: 8 } },
});
globalStyle('.mobile-stock .stock-select', { '@media': { '(max-width:360px)': { gap: 8 } } });
