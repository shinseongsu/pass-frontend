import { globalStyle } from '@vanilla-extract/css';

// 코인 화면 (19-d): the account and lists on the left, the trade panel on the right; order and list rules are shared.
globalStyle('.coin-trade', { gap: 20, position: 'sticky', top: 80, '@media': { '(max-width:960px)': { position: 'static' } } });
globalStyle('.coin-picker', { display: 'grid', gap: 8 });
globalStyle('.coin-search input, .coin-field input', {
  width: '100%',
  minHeight: 52,
  padding: '0 16px',
  border: '2px solid transparent',
  borderRadius: 14,
  background: 'var(--fill)',
  fontSize: 17,
  fontWeight: 600,
  outline: 'none',
});
globalStyle('.coin-search input:focus, .coin-field input:focus', { borderColor: 'var(--primary)', background: 'var(--surface)' });
globalStyle('.coin-results', { marginTop: 0 });
// 유의·주의 are a warning (brown), never the red that means up/buy.
globalStyle('.coin-flag', { padding: '2px 8px', borderRadius: 6, background: 'var(--warning-soft)', color: 'var(--warning)', fontSize: 13, fontWeight: 700 });
globalStyle('.coin-quote', { display: 'grid', gap: 8 });
globalStyle('.coin-name', { fontSize: 17, fontWeight: 700 });
globalStyle('.coin-price strong', { fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em' });
globalStyle('.coin-price', { fontSize: 15, fontWeight: 600 });
globalStyle('.coin-order', { display: 'grid', gap: 16 });
globalStyle('.coin-field', { display: 'grid', gap: 8, fontSize: 15, fontWeight: 600, color: 'var(--secondary)' });
globalStyle('.coin-available', { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 14 });
globalStyle('.coin-confirm', { display: 'grid', gap: 12 });
globalStyle('.coin-tax', { padding: '0 4px' });
// Recent coin orders: what was ordered on one line, how it went on the next, cancel on the right.
globalStyle('.order-row', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '12px 0' });
globalStyle('.list-row-main', { display: 'grid', gap: 4, minWidth: 0 });
globalStyle('.list-row-main span', { fontSize: 14, color: 'var(--secondary)' });
