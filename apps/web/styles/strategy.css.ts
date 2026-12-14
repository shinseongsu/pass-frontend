import { globalStyle } from '@vanilla-extract/css';

// 자동 주문: one row per strategy like the order list — a round icon, the name, one sentence and the state, and the
// on/off button on the right. Only a turned-on strategy gets the brand colour; everything else stays grey.
globalStyle('.strategy-item', { display: 'grid', gap: 12, padding: '16px 0', borderTop: '1px solid var(--line)' });
globalStyle('.strategy-item:first-child', { borderTop: 0, paddingTop: 4 });
globalStyle('.strategy-line', { display: 'flex', alignItems: 'center', gap: 12 });
globalStyle('.strategy-item .icon-tile', { background: 'var(--fill)', color: 'var(--secondary)' });
globalStyle('.strategy-item .icon-tile.on', { background: 'var(--soft)', color: 'var(--primary)' });
globalStyle('.icon-tile svg', { width: 18, height: 18, strokeWidth: 1.75 });
globalStyle('.strategy-main', { flex: 1, minWidth: 0, display: 'grid', gap: 2 });
globalStyle('.strategy-main strong', { fontSize: 16, fontWeight: 600 });
globalStyle('.strategy-what', { fontSize: 14, color: 'var(--secondary)' });
globalStyle('.strategy-state', { fontSize: 13, color: 'var(--muted)' });
globalStyle('.strategy-state.on', { color: 'var(--primary-text)', fontWeight: 500 });
// Narrow screens: the buttons go under the sentence, so the name and sentence keep the full width.
globalStyle('.strategy-line', { '@media': { '(max-width:600px)': { flexWrap: 'wrap' } } });
globalStyle('.strategy-actions', {
  display: 'flex',
  gap: 8,
  flexShrink: 0,
  '@media': { '(max-width:600px)': { flexBasis: '100%', justifyContent: 'flex-end' } },
});
globalStyle('.strategy-confirm', {
  display: 'grid',
  gap: 12,
  marginLeft: 52,
  padding: 16,
  borderRadius: 12,
  background: 'var(--fill)',
  '@media': { '(max-width:600px)': { marginLeft: 0 } },
});
globalStyle('.strategy-confirm-actions', { display: 'flex', justifyContent: 'flex-end', gap: 8 });
globalStyle('.strategy-notice', {
  padding: '12px 16px',
  borderRadius: 12,
  background: 'var(--warning-soft)',
  color: 'var(--warning)',
  fontSize: 14,
  fontWeight: 600,
});
globalStyle('.strategy-form', { display: 'grid', gap: 16 });
globalStyle('.strategy-pair', { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 });
globalStyle('.strategy-form select', {
  minHeight: 52,
  padding: '0 12px',
  border: '2px solid transparent',
  borderRadius: 12,
  background: 'var(--fill)',
  fontSize: 16,
  color: 'var(--ink)',
});
globalStyle('.run-item', { display: 'flex', alignItems: 'center', gap: 12, minHeight: 64, padding: '8px 0' });
globalStyle('.run-main', { flex: 1, minWidth: 0, display: 'grid', gap: 2 });
globalStyle('.run-main strong', { fontSize: 15, fontWeight: 600 });
globalStyle('.run-main span', { fontSize: 14, color: 'var(--secondary)' });
globalStyle('.run-main .run-why', { color: 'var(--warning)' });
globalStyle('.run-time', { fontSize: 13, color: 'var(--muted)', fontVariantNumeric: 'tabular-nums' });
