import { globalKeyframes, globalStyle } from '@vanilla-extract/css';

// One quiet top bar for every signed-in screen. The page is a grey canvas; each section is one white panel.
globalStyle('.app-shell', { minHeight: '100dvh', background: 'var(--canvas)' });
globalStyle('.topbar', {
  position: 'sticky',
  top: 0,
  zIndex: 20,
  display: 'flex',
  alignItems: 'center',
  gap: 32,
  height: 64,
  // Lines the bar up with the 1200px content column on wide screens.
  padding: '0 max(32px, calc((100% - 1200px) / 2 + 32px))',
  background: 'var(--surface)',
  borderBottom: '1px solid var(--line)',
  '@media': {
    '(max-width:720px)': { flexWrap: 'wrap', height: 'auto', gap: 0, padding: '8px 16px 0' },
  },
});
globalStyle('.brand', {
  fontSize: 24,
  lineHeight: 1,
  fontWeight: 700,
  color: 'var(--primary)',
  textDecoration: 'none',
});
globalStyle('.topnav', {
  display: 'flex',
  gap: 4,
  flex: 1,
  // Five places since 자동 주문 (11단계): on narrow desktops the row scrolls instead of pushing the page wider.
  minWidth: 0,
  overflowX: 'auto',
  scrollbarWidth: 'none',
  '@media': {
    // Phones (2026-12-13 점검: at 390px "자동 주문" hid past the edge with no sign): every place in one row of equal
    // tabs, icon over a short label, like an app's tab bar. Nothing scrolls, nothing hides.
    '(max-width:720px)': {
      order: 3,
      flexBasis: '100%',
      marginTop: 4,
      display: 'grid',
      gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
      gap: 0,
      overflowX: 'visible',
    },
  },
});
globalStyle('.topnav-link', {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  minHeight: 44,
  padding: '0 14px',
  borderRadius: 12,
  fontSize: 16,
  fontWeight: 600,
  color: 'var(--muted)',
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  transition: 'color 160ms var(--ease), background 160ms var(--ease)',
  '@media': {
    '(max-width:1080px)': { padding: '0 10px', fontSize: 15 },
    '(max-width:720px)': {
      flexDirection: 'column',
      justifyContent: 'center',
      gap: 4,
      minHeight: 56,
      padding: '6px 0',
      fontSize: 12,
      borderRadius: 10,
    },
  },
});
globalStyle('.topnav-link svg.lucide', { width: 20, height: 20 });
globalStyle('.topnav-link:hover', { color: 'var(--ink)', background: 'var(--canvas)' });
globalStyle('.topnav-link[aria-current="page"]', { color: 'var(--ink)', fontWeight: 700 });
globalStyle('.topnav-link[aria-current="page"] svg.lucide', { color: 'var(--primary)' });
globalStyle('.topnav-link:focus-visible', {
  outline: '2px solid var(--primary)',
  outlineOffset: 2,
});
globalStyle('.topbar .user-menu', { '@media': { '(max-width:720px)': { marginLeft: 'auto' } } });
globalStyle('.page', {
  width: '100%',
  maxWidth: 1200,
  margin: '0 auto',
  padding: '32px 32px 96px',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: 16,
  alignContent: 'start',
  '@media': { '(max-width:720px)': { padding: '16px 12px 120px', gap: 12 } },
});
// A section of a page: white, rounded, no border. Panels never nest.
globalStyle('.panel', {
  display: 'grid',
  gap: 16,
  alignContent: 'start',
  padding: 24,
  borderRadius: 16,
  background: 'var(--surface)',
  '@media': { '(max-width:720px)': { padding: '20px 16px', borderRadius: 16 } },
});
globalStyle('.panel-head', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
});
globalStyle('.page-title', { fontSize: 26, lineHeight: 1.3, fontWeight: 700 });
globalStyle('.page-head', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 16,
  flexWrap: 'wrap',
  padding: '8px 4px',
});
// Section headings inside a page share one size.
globalStyle('.section-title', { fontSize: 18, lineHeight: 1.4, fontWeight: 700 });
globalStyle('.section-title .count', { color: 'var(--primary)' });
globalStyle('.muted-note', { fontSize: 14, color: 'var(--muted)' });
globalStyle('.skeleton', { background: 'var(--fill)', borderRadius: 8 });
globalStyle('.spinning', { animation: 'spin 1.2s linear infinite' });
globalKeyframes('spin', { to: { transform: 'rotate(360deg)' } });
// Two columns on wide screens: the main panels and a narrow side column.
globalStyle('.two-col', {
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) 360px',
  gap: 16,
  alignItems: 'start',
  '@media': { '(max-width:960px)': { gridTemplateColumns: 'minmax(0, 1fr)', gap: 12 } },
});
globalStyle('.col', {
  display: 'grid',
  gap: 16,
  alignContent: 'start',
  minWidth: 0,
  '@media': { '(max-width:720px)': { gap: 12 } },
});
