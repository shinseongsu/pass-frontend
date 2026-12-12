import { globalStyle } from '@vanilla-extract/css';

// Stock screen: price, today's range and my holding on the left; the order panel on the right (a sheet on phones).
globalStyle('.stock-layout', {
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) 400px',
  gap: 16,
  alignItems: 'start',
  '@media': { '(max-width:900px)': { gridTemplateColumns: 'minmax(0, 1fr)', gap: 12 } },
});
globalStyle('.stock-main', { display: 'grid', gap: 16, minWidth: 0, '@media': { '(max-width:720px)': { gap: 12 } } });
globalStyle('.stock-side', { position: 'sticky', top: 80 });
globalStyle('.stock-head', { gap: 6 });
globalStyle('.stock-title', { display: 'flex', alignItems: 'center', gap: 12 });
globalStyle('.stock-name', { fontSize: 22, lineHeight: 1.3, fontWeight: 700 });
globalStyle('.stock-code', { fontSize: 14, fontWeight: 500, color: 'var(--muted)' });
globalStyle('.stock-price', {
  fontSize: 40,
  lineHeight: 1.25,
  fontWeight: 700,
  letterSpacing: '-0.02em',
  marginTop: 12,
  minHeight: 50,
  '@media': { '(max-width:600px)': { fontSize: 34 } },
});
globalStyle('.stock-price.muted', { color: 'var(--muted)' });
globalStyle('.stock-change', { fontSize: 17, fontWeight: 600 });
globalStyle('.stock-note', { fontSize: 14, color: 'var(--muted)' });
globalStyle('.stock-late', {
  width: 'fit-content',
  marginTop: 4,
  padding: '6px 10px',
  borderRadius: 8,
  background: 'var(--warning-soft)',
  color: 'var(--warning)',
  fontSize: 14,
  fontWeight: 600,
});
globalStyle('.holding-figure', { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' });
globalStyle('.stock-holding-value', { fontSize: 28, fontWeight: 700, letterSpacing: '-0.01em' });
globalStyle('.stock-holding-gain', { fontSize: 16, fontWeight: 600 });
globalStyle('.stock-details summary', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  minHeight: 32,
  cursor: 'pointer',
  fontSize: 18,
  fontWeight: 700,
  listStyle: 'none',
});
globalStyle('.stock-details summary::-webkit-details-marker', { display: 'none' });
globalStyle('.stock-details summary::after', { content: '"›"', color: 'var(--muted)', fontSize: 22, transform: 'rotate(90deg)' });
globalStyle('.stock-details[open] summary::after', { transform: 'rotate(-90deg)' });
globalStyle('.stock-details[open] summary', { marginBottom: 12 });

// The phone bottom bar: [매도] [매수] always in reach; the order opens as a sheet over the page.
globalStyle('.trade-bar', { display: 'none' });
globalStyle('.order-close', { display: 'none' });
globalStyle('.trade-bar', {
  '@media': {
    '(max-width:900px)': {
      position: 'fixed',
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 30,
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 8,
      padding: '12px 16px calc(12px + env(safe-area-inset-bottom))',
      background: 'var(--surface)',
      boxShadow: '0 -4px 16px #161b2214',
    },
  },
});
globalStyle('.stock-side', {
  '@media': {
    '(max-width:900px)': {
      position: 'fixed',
      inset: 'auto 0 0 0',
      zIndex: 40,
      maxHeight: '88dvh',
      overflowY: 'auto',
      display: 'none',
      borderRadius: '24px 24px 0 0',
      background: 'var(--surface)',
      boxShadow: '0 -12px 48px #161b2233',
    },
  },
});
globalStyle('.stock-side[data-open="true"]', { '@media': { '(max-width:900px)': { display: 'block' } } });
globalStyle('.sheet-backdrop', { display: 'none' });
globalStyle('.sheet-backdrop[data-open="true"]', {
  '@media': { '(max-width:900px)': { display: 'block', position: 'fixed', inset: 0, zIndex: 35, background: '#161b2266', border: 0 } },
});
globalStyle('.stock-side[data-open="true"] .order-close', {
  '@media': { '(max-width:900px)': { display: 'grid', position: 'absolute', top: 8, right: 8, zIndex: 1 } },
});
globalStyle('.stock-side .order-sheet', {
  '@media': { '(max-width:900px)': { borderRadius: '24px 24px 0 0', padding: '60px 16px 32px' } },
});

// Orders, returns, notifications, the health strip and market status.
globalStyle('.note-list', { display: 'grid', gap: 4, margin: 0, padding: 0, listStyle: 'none' });
globalStyle('.note-list li', { display: 'flex', gap: 12, alignItems: 'flex-start', padding: '10px 0' });
globalStyle('.note-list li > div', { display: 'grid', gap: 2, fontSize: 15, fontWeight: 500 });
globalStyle('.note-list li.warn .note-text', { color: 'var(--warning)' });
globalStyle('.returns-column', { display: 'grid', gap: 16, maxWidth: 840, width: '100%', '@media': { '(max-width:720px)': { gap: 12 } } });
globalStyle('.health-banner', {
  padding: '10px max(16px, calc((100% - 1200px) / 2 + 32px))',
  background: 'var(--warning-soft)',
  color: 'var(--warning)',
  fontSize: 15,
  fontWeight: 600,
});
globalStyle('.market-status', { display: 'grid', gap: 8, fontSize: 15 });
globalStyle('.market-status p', { display: 'flex', alignItems: 'center', gap: 8 });
globalStyle('.rules-block', { display: 'grid', gap: 8 });
globalStyle('.rules-title', { fontSize: 16, fontWeight: 700 });
