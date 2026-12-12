import { globalKeyframes, globalStyle } from '@vanilla-extract/css';

// The list and, on wide screens, the selected stock and allocation beside it. No card frames: space separates them.
globalStyle('.account-workspace', {
  display: 'grid',
  gridTemplateColumns: 'minmax(0,1fr) 320px',
  gap: 48,
  alignItems: 'start',
  '@media': { '(max-width:1279px)': { gridTemplateColumns: 'minmax(0,1fr)' } },
});
globalStyle('.account-inspector', {
  display: 'grid',
  gap: 40,
  position: 'sticky',
  top: 96,
  '@media': { '(max-width:1279px)': { display: 'none' } },
});
globalStyle('.detail-content', { display: 'grid', gap: 16 });
globalStyle('.detail-name', { fontSize: 18, fontWeight: 600 });
globalStyle('.detail-price', { fontSize: 28, lineHeight: 1.3, fontWeight: 600 });
globalStyle('.detail-change', { fontSize: 14 });
globalStyle('.detail-facts', { display: 'grid', gap: 10, margin: 0 });
globalStyle('.detail-facts div', {
  display: 'flex',
  justifyContent: 'space-between',
  gap: 12,
  fontSize: 14,
});
globalStyle('.detail-facts dt', { color: 'var(--muted)' });
globalStyle('.detail-facts dd', { margin: 0 });

globalStyle('.allocation', { display: 'grid', gap: 12 });
globalStyle('.allocation-item', {
  display: 'grid',
  gap: 6,
  padding: '4px 0',
  border: 0,
  background: 'none',
  textAlign: 'left',
});
globalStyle('.allocation-item > span:first-child', {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: 14,
});
globalStyle('.allocation-item strong', { fontWeight: 500 });
globalStyle('.allocation-track', {
  height: 6,
  borderRadius: 3,
  background: 'var(--bg)',
  overflow: 'hidden',
});
globalStyle('.allocation-track i', {
  display: 'block',
  height: '100%',
  background: 'var(--disabled)',
  transformOrigin: 'left',
  transition: 'transform 160ms var(--ease), background 160ms var(--ease)',
});
globalStyle('.allocation-item[data-selected="true"] .allocation-track i', {
  background: 'var(--primary)',
});

globalStyle('.holding-sheet', {
  padding: 0,
  border: 0,
  width: 'min(480px,calc(100% - 32px))',
  maxHeight: 'calc(100dvh - 32px)',
  borderRadius: 20,
  color: 'var(--ink)',
  background: 'var(--surface)',
  overflowY: 'auto',
  '@media': {
    '(max-width:600px)': {
      inset: 'auto 0 0',
      margin: 0,
      width: '100%',
      maxWidth: '100%',
      borderRadius: '20px 20px 0 0',
    },
  },
});
globalStyle('.holding-sheet::backdrop', { background: '#20252d66' });
globalStyle('.holding-sheet[open]', { animation: 'sheet-enter 200ms var(--ease)' });
globalStyle('.holding-sheet-inner', { position: 'relative', padding: 24 });
globalStyle('.sheet-close', { position: 'absolute', top: 16, right: 16 });
globalKeyframes('sheet-enter', {
  from: { opacity: 0, transform: 'translateY(8px)' },
  to: { opacity: 1, transform: 'translateY(0)' },
});
