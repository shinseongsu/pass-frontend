import { globalStyle } from '@vanilla-extract/css';

const mobile = '(max-width:900px)';
globalStyle('.topbar', {
  '@media': {
    [mobile]: {
      height: 'auto',
      minHeight: 120,
      display: 'grid',
      gridTemplateColumns: '1fr auto auto',
      gap: '12px',
      padding: '16px',
      position: 'sticky',
    },
  },
});
globalStyle('.brand', { '@media': { [mobile]: { width: 'auto', gap: 12 } } });
globalStyle('.brand-name', { '@media': { [mobile]: { fontSize: 24 } } });
globalStyle('.header-end', { '@media': { [mobile]: { display: 'none' } } });
globalStyle('.mobile-menu', {
  '@media': { [mobile]: { display: 'grid', gridColumn: 3, gridRow: 1 } },
});
globalStyle('.environment-switch', {
  '@media': {
    [mobile]: { gridColumn: '1 / -1', gridRow: 2, width: '100%', margin: 0, padding: 4, gap: 0 },
  },
});
globalStyle('.environment-button', {
  '@media': { [mobile]: { padding: '8px 4px', minHeight: 44, fontSize: 12 } },
});
globalStyle('.sidebar', {
  '@media': {
    [mobile]: {
      top: 0,
      width: 260,
      zIndex: 50,
      padding: '24px 16px',
      transform: 'translateX(-100%)',
      visibility: 'hidden',
    },
  },
});
globalStyle('.sidebar.open', {
  '@media': { [mobile]: { transform: 'translateX(0)', visibility: 'visible' } },
});
globalStyle('.sidebar-top', {
  '@media': {
    [mobile]: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 16,
    },
  },
});
globalStyle('.sidebar-top .section-label', { '@media': { [mobile]: { marginBottom: 0 } } });
globalStyle('.close-menu', { '@media': { [mobile]: { display: 'grid' } } });
globalStyle('.sidebar-backdrop', {
  '@media': {
    [mobile]: {
      display: 'block',
      position: 'fixed',
      inset: 0,
      zIndex: 40,
      background: '#20252d66',
      border: 0,
    },
  },
});
globalStyle('.main-content', { '@media': { [mobile]: { marginLeft: 0, padding: '24px 16px' } } });
globalStyle('.page-heading', { '@media': { [mobile]: { marginBottom: 24, gap: 16 } } });
globalStyle('h1', { '@media': { [mobile]: { fontSize: 24 } } });
globalStyle('.page-heading p', { '@media': { [mobile]: { fontSize: 13 } } });
globalStyle('.account-strip', { '@media': { [mobile]: { gap: 8 } } });
globalStyle('.account-strip-title', { '@media': { [mobile]: { fontSize: 12 } } });
globalStyle('.summary-grid', {
  '@media': { '(max-width:1200px)': { gridTemplateColumns: 'repeat(2,minmax(0,1fr))' } },
});
globalStyle('.summary-card:nth-child(3)', {
  '@media': { '(max-width:1200px)': { borderLeft: '1px solid var(--line)' } },
});
globalStyle('.summary-card:nth-child(n+3)', {
  '@media': { '(max-width:1200px)': { borderTop: '1px solid var(--line)' } },
});
globalStyle('.summary-grid', { '@media': { [mobile]: { marginBottom: 24 } } });
globalStyle('.summary-card', { '@media': { [mobile]: { padding: 16 } } });
globalStyle('.summary-card.featured', {
  '@media': { [mobile]: { gridColumn: '1 / -1', padding: '20px 16px' } },
});
globalStyle('.summary-card.profit-card', {
  '@media': {
    [mobile]: {
      gridColumn: '1 / -1',
      borderLeft: '1px solid var(--line)',
      borderTop: '1px solid var(--line)',
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      gap: '4px 8px',
    },
  },
});
globalStyle('.profit-card .card-label', {
  '@media': { [mobile]: { marginBottom: 0, alignSelf: 'center' } },
});
globalStyle('.profit-card .card-foot', {
  '@media': { [mobile]: { gridColumn: '1 / -1', marginTop: 0, justifyContent: 'flex-end' } },
});
globalStyle('.card-value', { '@media': { [mobile]: { fontSize: 22 } } });
globalStyle('.hero-value', { '@media': { [mobile]: { fontSize: 32 } } });
globalStyle('.card-label', { '@media': { [mobile]: { marginBottom: 12 } } });
globalStyle('.card-foot', { '@media': { [mobile]: { marginTop: 8 } } });
