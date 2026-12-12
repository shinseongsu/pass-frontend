import { globalStyle } from '@vanilla-extract/css';

// The order panel: one question per step, big inputs and one full-width button. Buy is red, sell indigo;
// warnings are brown (red stays for up/buy only). A button that cannot be pressed stays readable.
globalStyle('.order-sheet', {
  display: 'grid',
  gap: 20,
  padding: 24,
  borderRadius: 16,
  background: 'var(--surface)',
  '@media': { '(max-width:600px)': { padding: '24px 16px' } },
});
globalStyle('.order-sides', { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, padding: 4, borderRadius: 12, background: 'var(--fill)' });
globalStyle('.order-side', {
  minHeight: 44,
  border: 0,
  borderRadius: 9,
  background: 'transparent',
  color: 'var(--muted)',
  fontSize: 16,
  fontWeight: 600,
});
globalStyle('.order-side[aria-selected="true"]', { background: 'var(--surface)', boxShadow: '0 1px 3px #161b221a' });
globalStyle('.order-side.buy[aria-selected="true"]', { color: 'var(--red)' });
globalStyle('.order-side.sell[aria-selected="true"]', { color: 'var(--blue)' });
globalStyle('.order-steps', { display: 'flex', gap: 8, margin: 0, padding: 0, listStyle: 'none', fontSize: 14, fontWeight: 600 });
globalStyle('.order-steps li', { flex: 1, display: 'grid', gap: 6, color: 'var(--muted)' });
globalStyle('.order-steps li::before', { content: '""', height: 4, borderRadius: 2, background: 'var(--fill)' });
globalStyle('.order-steps li[aria-current="step"]', { color: 'var(--ink)' });
globalStyle('.order-steps li[aria-current="step"]::before, .order-steps li:has(button)::before', { background: 'var(--primary)' });
globalStyle('.order-steps button', { padding: 0, minHeight: 24, border: 0, background: 'none', color: 'var(--primary-text)', textAlign: 'left', fontWeight: 600 });
globalStyle('.order-step', { display: 'grid', gap: 16 });
globalStyle('.order-question', { fontSize: 24, lineHeight: 1.35, fontWeight: 700, letterSpacing: '-0.01em' });
globalStyle('.order-explain', { fontSize: 15, color: 'var(--secondary)' });
globalStyle('.order-line', { fontSize: 15, fontWeight: 500, color: 'var(--secondary)' });
globalStyle('.order-line.muted', { color: 'var(--muted)', fontSize: 14 });
globalStyle('.order-warn-line', { fontSize: 15, fontWeight: 600, color: 'var(--warning)' });
globalStyle('.order-warn', {
  display: 'grid',
  gap: 10,
  padding: 16,
  borderRadius: 12,
  background: 'var(--warning-soft)',
  color: 'var(--warning)',
  fontSize: 15,
  fontWeight: 600,
});
globalStyle('.price-input, .qty-input', { display: 'flex', alignItems: 'center', gap: 8 });
globalStyle('.price-input label', { flex: 1 });
globalStyle('.price-input input, .qty-input input', {
  width: '100%',
  minWidth: 0,
  minHeight: 60,
  padding: '0 12px',
  border: '2px solid transparent',
  borderRadius: 14,
  background: 'var(--fill)',
  fontSize: 26,
  fontWeight: 700,
  textAlign: 'center',
  outline: 'none',
});
globalStyle('.price-input input:focus, .qty-input input:focus', { borderColor: 'var(--primary)', background: 'var(--surface)' });
globalStyle('.price-input input[aria-invalid="true"], .qty-input input[aria-invalid="true"]', { borderColor: 'var(--warning)' });
globalStyle('.qty-input span', { fontSize: 20, fontWeight: 600, color: 'var(--secondary)' });
globalStyle('.step-button', {
  minWidth: 60,
  minHeight: 60,
  border: 0,
  borderRadius: 14,
  background: 'var(--fill)',
  color: 'var(--ink)',
  fontSize: 24,
  fontWeight: 600,
});
globalStyle('.step-button:disabled', { color: 'var(--disabled-text)' });
globalStyle('.fix-buttons', { display: 'flex', flexWrap: 'wrap', gap: 8 });
globalStyle('.chip', {
  minHeight: 44,
  padding: '0 16px',
  border: 0,
  borderRadius: 12,
  background: 'var(--fill)',
  color: 'var(--ink)',
  fontSize: 15,
  fontWeight: 600,
});
globalStyle('.chip:hover', { background: 'var(--line)' });
globalStyle('.order-warn .chip', { background: 'var(--surface)', color: 'var(--warning)' });
globalStyle('.order-facts', { display: 'grid', gap: 12, margin: 0, padding: 16, borderRadius: 14, background: 'var(--canvas)' });
globalStyle('.order-facts div', { display: 'flex', justifyContent: 'space-between', gap: 16, fontSize: 15 });
globalStyle('.order-facts dt', { color: 'var(--secondary)', fontWeight: 500 });
globalStyle('.order-facts dd', { margin: 0, textAlign: 'right', fontWeight: 600 });
globalStyle('.order-facts div.strong', { fontSize: 18, fontWeight: 700 });
globalStyle('.order-facts div.strong dt', { color: 'var(--ink)' });
globalStyle('.order-help', { fontSize: 14, color: 'var(--secondary)' });
globalStyle('.order-help summary', { width: 'fit-content', minHeight: 32, cursor: 'pointer', color: 'var(--primary-text)', fontWeight: 600 });
globalStyle('.order-help p', { marginTop: 8 });
globalStyle('.order-primary, .order-secondary', {
  display: 'grid',
  placeItems: 'center',
  minHeight: 56,
  borderRadius: 16,
  fontSize: 17,
  fontWeight: 700,
  textDecoration: 'none',
});
globalStyle('.order-primary', { border: 0, background: 'var(--primary)', color: 'var(--surface)' });
globalStyle('.order-primary:hover:not(:disabled)', { background: 'var(--primary-pressed)' });
globalStyle('.order-primary.buy', { background: 'var(--red)' });
globalStyle('.order-primary.sell', { background: 'var(--blue)' });
globalStyle('.order-primary.buy:hover:not(:disabled)', { background: 'var(--red-pressed)' });
globalStyle('.order-primary.sell:hover:not(:disabled)', { background: 'var(--blue-pressed)' });
globalStyle('.order-primary:disabled', { background: 'var(--disabled)', color: 'var(--disabled-text)', opacity: 1 });
globalStyle('.order-secondary', { border: 0, background: 'var(--fill)', color: 'var(--ink)' });
globalStyle('.order-status', { width: 'fit-content', fontSize: 14, fontWeight: 700, color: 'var(--secondary)' });
globalStyle('.order-status.refused', { color: 'var(--warning)' });
globalStyle('.order-locked', { fontSize: 16, fontWeight: 500, color: 'var(--secondary)' });
globalStyle('.order-why', { color: 'var(--warning)' });
globalStyle('.order-cancel', {
  minHeight: 44,
  padding: '0 14px',
  border: 0,
  borderRadius: 10,
  background: 'var(--fill)',
  color: 'var(--ink)',
  fontSize: 14,
  fontWeight: 600,
});
