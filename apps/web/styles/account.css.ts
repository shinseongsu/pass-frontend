import { globalStyle } from '@vanilla-extract/css';

// The market switch and the live-feed note above a summary.
globalStyle('.account-heading', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 16,
  flexWrap: 'wrap',
});
// Older hand-made tracks (broker screen) read like ds-web Segmented.
globalStyle('.segmented', {
  display: 'flex',
  gap: 4,
  padding: 4,
  borderRadius: 12,
  background: 'var(--fill)',
  maxWidth: '100%',
  '@media': {
    '(max-width:600px)': { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', width: '100%' },
  },
});
globalStyle('.segment', {
  minHeight: 36,
  padding: '0 16px',
  border: 0,
  borderRadius: 9,
  background: 'transparent',
  color: 'var(--muted)',
  fontSize: 15,
  fontWeight: 600,
  whiteSpace: 'nowrap',
});
globalStyle('.segment[aria-pressed="true"], .segment[aria-selected="true"]', {
  background: 'var(--surface)',
  color: 'var(--ink)',
  boxShadow: '0 1px 3px #161b221a',
});
globalStyle('.segment.live[aria-pressed="true"]', { color: 'var(--warning)' });
globalStyle('.refresh-group', { display: 'flex', alignItems: 'center', gap: 12 });
globalStyle('.refresh-button', { minHeight: 44 });

// Summary: one large figure, the two comparisons under it, a small line of real closes beside it, then two facts.
globalStyle('.account-summary', { gap: 20 });
globalStyle('.summary-top', { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' });
globalStyle('.summary-figures', { display: 'grid', gap: 6, minWidth: 0 });
globalStyle('.summary-label', { fontSize: 15, fontWeight: 600, color: 'var(--secondary)' });
globalStyle('.summary-hero', {
  fontSize: 40,
  lineHeight: 1.25,
  fontWeight: 700,
  letterSpacing: '-0.02em',
  overflowWrap: 'anywhere',
  '@media': { '(max-width:600px)': { fontSize: 32 } },
});
globalStyle('.summary-skeleton', { height: 52, maxWidth: 280 });
globalStyle('.summary-change', { display: 'flex', gap: 8, fontSize: 16, fontWeight: 600 });
globalStyle('.summary-change-label', { color: 'var(--muted)', fontWeight: 500 });
globalStyle('.summary-facts', {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: 8,
  margin: 0,
});
globalStyle('.summary-facts div', { display: 'grid', gap: 2, padding: '14px 16px', borderRadius: 12, background: 'var(--canvas)' });
globalStyle('.summary-facts dt', { fontSize: 14, fontWeight: 500, color: 'var(--muted)' });
globalStyle('.summary-facts dd', { margin: 0, fontSize: 17, fontWeight: 700 });

// A failed read: calm, with a way to try again.
globalStyle('.error-banner', {
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: 16,
  padding: 20,
  borderRadius: 16,
  background: 'var(--warning-soft)',
});
globalStyle('.error-banner strong', { fontSize: 16, fontWeight: 700 });
globalStyle('.error-banner p', { color: 'var(--secondary)', fontSize: 15, marginTop: 4 });
globalStyle('.error-details', { fontSize: 13, color: 'var(--muted)', marginTop: 8 });
globalStyle('.error-details summary', { cursor: 'pointer', width: 'fit-content' });
globalStyle('.request-id', {
  display: 'block',
  fontFamily: 'ui-monospace, monospace',
  fontSize: 12,
  marginTop: 4,
  wordBreak: 'break-all',
});
