import { globalStyle } from '@vanilla-extract/css';

const mobile = '(max-width:900px)';
globalStyle('.table-scroll', { '@media': { [mobile]: { display: 'none' } } });
globalStyle('.mobile-holdings', { '@media': { [mobile]: { display: 'block' } } });
globalStyle('.holdings-heading', {
  '@media': { [mobile]: { padding: '20px 16px 16px', gap: 8, alignItems: 'baseline' } },
});
globalStyle('.holdings-heading h2', { '@media': { [mobile]: { fontSize: 16, flexShrink: 0 } } });
globalStyle('.updated-at', {
  '@media': { [mobile]: { fontSize: 12, whiteSpace: 'normal', textAlign: 'right' } },
});
globalStyle('.table-toolbar', {
  '@media': { [mobile]: { padding: '0 16px 16px', flexWrap: 'wrap', gap: 12 } },
});
globalStyle('.filter-tabs', { '@media': { [mobile]: { width: '100%' } } });
globalStyle('.filter-tabs button', { '@media': { [mobile]: { minHeight: 40 } } });
globalStyle('.search-input', { '@media': { [mobile]: { width: '100%', minHeight: 44 } } });
globalStyle('.search-input input', { '@media': { [mobile]: { fontSize: 14 } } });
globalStyle('.mobile-stock', {
  '@media': { [mobile]: { borderTop: '1px solid var(--line)', padding: 16 } },
});
globalStyle('.mobile-stock-heading', {
  '@media': {
    [mobile]: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  },
});
globalStyle('.stock-title strong', { '@media': { [mobile]: { maxWidth: 160 } } });
globalStyle('.mobile-stock-value', {
  '@media': { [mobile]: { textAlign: 'right', flexShrink: 0 } },
});
globalStyle('.mobile-stock-value strong', {
  '@media': { [mobile]: { display: 'block', fontSize: 15, fontWeight: 500 } },
});
globalStyle('.mobile-stock-value > span', { '@media': { [mobile]: { fontSize: 13 } } });
globalStyle('.mobile-stock dl', {
  '@media': {
    [mobile]: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
      gap: '12px 16px',
      margin: '16px 0 0',
      padding: '16px 0 0',
      borderTop: '1px solid var(--line)',
    },
  },
});
globalStyle('.mobile-stock dl > div', {
  '@media': {
    [mobile]: { display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 12 },
  },
});
globalStyle('.mobile-stock dt', { '@media': { [mobile]: { color: 'var(--muted)' } } });
globalStyle('.mobile-stock dd', {
  '@media': { [mobile]: { margin: 0, color: 'var(--secondary)', textAlign: 'right' } },
});
globalStyle('.mobile-stock dd.positive', { '@media': { [mobile]: { color: 'var(--red)' } } });
globalStyle('.mobile-stock dd.negative', { '@media': { [mobile]: { color: 'var(--blue)' } } });
globalStyle('.table-footer', { '@media': { [mobile]: { padding: '12px 16px' } } });
globalStyle('.table-footer > span:last-child', { '@media': { [mobile]: { display: 'none' } } });
globalStyle('.error-banner', { '@media': { [mobile]: { flexWrap: 'wrap', padding: 16 } } });
globalStyle('.error-banner > div', { '@media': { [mobile]: { flexBasis: 'calc(100% - 32px)' } } });
globalStyle('.error-banner button', { '@media': { [mobile]: { marginLeft: 30 } } });
globalStyle('.help-dialog', { '@media': { [mobile]: { padding: 24 } } });
globalStyle('.card-value', { '@media': { '(max-width:360px)': { fontSize: 18 } } });
globalStyle('.environment-button', {
  '@media': { '(max-width:360px)': { fontSize: 11, paddingInline: 2 } },
});
globalStyle('.stock-title strong', { '@media': { '(max-width:360px)': { maxWidth: 120 } } });
