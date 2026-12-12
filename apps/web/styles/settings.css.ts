import { globalStyle } from '@vanilla-extract/css';

// Social buttons under the login forms, and the account settings page.
globalStyle('.social-login', { display: 'grid', gap: 8 });
globalStyle('.social-divider', {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  fontSize: 12,
  color: 'var(--muted)',
  marginBottom: 4,
});
globalStyle('.social-divider::before, .social-divider::after', {
  content: '""',
  flex: 1,
  height: 1,
  background: 'var(--line)',
});
globalStyle('.social-button', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: 44,
  borderRadius: 10,
  border: '1px solid var(--line)',
  background: 'var(--surface)',
  color: 'var(--ink)',
  fontSize: 14,
  fontWeight: 500,
  textDecoration: 'none',
});
globalStyle('.social-button:hover', { background: 'var(--bg)' });
// Providers ask for their own button colours; kept to the two whose guides require it.
globalStyle('.social-button.kakao', {
  background: '#fee500',
  borderColor: '#fee500',
  color: '#191600',
});
globalStyle('.social-button.naver', {
  background: '#03a94d',
  borderColor: '#03a94d',
  color: '#ffffff',
});
globalStyle('.settings-column', { width: '100%', maxWidth: 640, display: 'grid', gap: 16, '@media': { '(max-width:720px)': { gap: 12 } } });
// One white panel per section on the grey page, like every other screen.
globalStyle('.settings-card', {
  display: 'grid',
  gap: 16,
  padding: 24,
  borderRadius: 16,
  background: 'var(--surface)',
  '@media': { '(max-width:720px)': { padding: '20px 16px' } },
});
globalStyle('.settings-card h2', { fontSize: 18, fontWeight: 700 });
globalStyle('.settings-note', { fontSize: 15, color: 'var(--secondary)' });
globalStyle('.method-list', { listStyle: 'none', margin: 0, padding: 0, display: 'grid' });
globalStyle('.method-row', {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  minHeight: 64,
  borderTop: '1px solid var(--line)',
});
globalStyle('.method-row:first-child', { borderTop: 0 });
globalStyle('.method-row > div', { flex: 1, display: 'grid' });
globalStyle('.method-row strong', { fontSize: 16, fontWeight: 600 });
globalStyle('.method-row span', { fontSize: 14, color: 'var(--muted)' });
globalStyle('.method-row > svg', { color: 'var(--secondary)' });
globalStyle('.provider-dot', { width: 18, height: 18, borderRadius: 6, background: 'var(--line)' });
globalStyle('.provider-dot.kakao', { background: '#fee500' });
globalStyle('.provider-dot.naver', { background: '#03a94d' });
globalStyle('.provider-dot.google', { background: '#e8ecf0' });
globalStyle('.provider-dot.apple', { background: '#20252d' });
globalStyle('.method-link', {
  fontSize: 15,
  fontWeight: 500,
  color: 'var(--primary)',
  textDecoration: 'none',
});
// Leaving or wiping is a warning (brown), never the red that means up/buy.
globalStyle('.danger-button', { color: 'var(--warning)', background: 'var(--warning-soft)' });
// 계좌 초기화 (B4): one row per market, the confirm step opens under its own row.
globalStyle('.reset-item', { display: 'grid', gap: 12, padding: '12px 0', borderTop: '1px solid var(--line)' });
globalStyle('.reset-item:first-child', { borderTop: 0, paddingTop: 0 });
globalStyle('.reset-head', { display: 'flex', alignItems: 'center', gap: 12 });
globalStyle('.reset-head > div', { flex: 1, display: 'grid', gap: 2 });
globalStyle('.reset-head strong', { fontSize: 16, fontWeight: 600 });
globalStyle('.reset-head span', { fontSize: 14, color: 'var(--muted)' });
globalStyle('.reset-confirm', {
  display: 'grid',
  gap: 8,
  padding: 16,
  borderRadius: 12,
  background: 'var(--canvas)',
});
globalStyle('.reset-confirm p', { margin: 0, fontSize: 15 });
globalStyle('.reset-actions', { display: 'flex', justifyContent: 'flex-end', gap: 8 });
