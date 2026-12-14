import { globalStyle } from '@vanilla-extract/css';

// 과거로 돌려 보기: a quiet grey box under the strategy. The return is the one big number; up red, down indigo like the
// rest of the app. Only my value line is drawn, never the price.
globalStyle('.backtest', { display: 'grid', gap: 12, padding: 16, borderRadius: 12, background: 'var(--fill)' });
globalStyle('.strategy-item .backtest', { marginLeft: 52, '@media': { '(max-width:600px)': { marginLeft: 0 } } });
globalStyle('.backtest-head', { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 });
globalStyle('.backtest-result', { display: 'grid', gap: 16 });
globalStyle('.backtest-top', { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 });
globalStyle('.backtest-top > div', { display: 'grid', gap: 4 });
globalStyle('.backtest-label', { fontSize: 13, color: 'var(--secondary)' });
globalStyle('.backtest-rate', { fontSize: 28, fontWeight: 700, fontVariantNumeric: 'tabular-nums', lineHeight: 1.2 });
globalStyle('.backtest-sub', { fontSize: 14, color: 'var(--secondary)', fontVariantNumeric: 'tabular-nums' });
globalStyle('.backtest-stats', { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, margin: 0 });
globalStyle('.backtest-stats div', { display: 'grid', gap: 2, padding: 12, borderRadius: 8, background: 'var(--surface)' });
globalStyle('.backtest-stats dt', { fontSize: 13, color: 'var(--secondary)' });
globalStyle('.backtest-stats dd', { margin: 0, fontSize: 15, fontWeight: 600, fontVariantNumeric: 'tabular-nums' });
globalStyle('.backtest-orders', { display: 'grid', gap: 0, margin: 0, padding: 0, listStyle: 'none' });
globalStyle('.backtest-orders li', {
  display: 'grid',
  gridTemplateColumns: '72px 40px 1fr auto',
  alignItems: 'center',
  gap: 8,
  minHeight: 40,
  fontSize: 14,
  borderTop: '1px solid var(--line)',
  fontVariantNumeric: 'tabular-nums',
});
globalStyle('.backtest-orders li:first-child', { borderTop: 0 });
globalStyle('.backtest-orders time', { color: 'var(--muted)', fontSize: 13 });
globalStyle('.backtest-what', { minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' });
globalStyle('.backtest-ok', { color: 'var(--secondary)', fontSize: 13 });
globalStyle('.backtest-no', { color: 'var(--warning)', fontSize: 13 });
globalStyle('.backtest .trend-line', { width: 200 });
globalStyle('.panel > .backtest', { marginTop: 16 });
