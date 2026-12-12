import { globalStyle } from '@vanilla-extract/css';

// Sign-up, login and mail-link pages: one quiet column on the canvas, the form is the only surface.
globalStyle('.auth-page', {
  minHeight: '100dvh',
  display: 'grid',
  placeItems: 'start center',
  padding: '64px 24px 48px',
  '@media': { '(max-width:600px)': { padding: '32px 16px' } },
});
globalStyle('.auth-column', { width: '100%', maxWidth: 400, display: 'grid', gap: 24 });
globalStyle('.auth-column > .brand', { width: 'fit-content', fontSize: 24 });
globalStyle('.auth-card', {
  display: 'grid',
  gap: 24,
  padding: 32,
  borderRadius: 20,
  background: 'var(--surface)',
  '@media': { '(max-width:600px)': { padding: 24 } },
});
globalStyle('.auth-card h1', { fontSize: 26, lineHeight: 1.35, fontWeight: 700 });
globalStyle('.auth-description', { marginTop: 8, fontSize: 15, color: 'var(--secondary)' });
globalStyle('.auth-form', { display: 'grid', gap: 16 });
globalStyle('.auth-field', { display: 'grid', gap: 8 });
globalStyle('.auth-field > span', { fontSize: 15, fontWeight: 600, color: 'var(--secondary)' });
globalStyle('.auth-field input', {
  width: '100%',
  minHeight: 52,
  padding: '0 16px',
  border: '2px solid transparent',
  borderRadius: 14,
  background: 'var(--fill)',
  fontSize: 17,
  outline: 'none',
});
globalStyle('.auth-field input:focus', { borderColor: 'var(--primary)', background: 'var(--surface)' });
globalStyle('.auth-field input[aria-invalid="true"]', { borderColor: 'var(--warning)' });
globalStyle('.auth-field small', { fontSize: 13, color: 'var(--muted)' });
globalStyle('.auth-submit', { width: '100%', minHeight: 56, fontSize: 17, borderRadius: 16 });
globalStyle('.auth-alert', {
  display: 'grid',
  gap: 4,
  padding: '12px 16px',
  borderRadius: 12,
  fontSize: 15,
  background: 'var(--warning-soft)',
  color: 'var(--warning)',
});
globalStyle('.auth-alert.info', {
  background: 'var(--canvas)',
  color: 'var(--secondary)',
});
globalStyle('.auth-alert strong', { fontWeight: 500 });
globalStyle('.auth-alert .request-id', { color: 'var(--muted)' });
globalStyle('.auth-links', {
  display: 'flex',
  justifyContent: 'center',
  flexWrap: 'wrap',
  gap: 16,
  fontSize: 13,
  color: 'var(--secondary)',
});
globalStyle('.auth-links a, .auth-inline-link', {
  color: 'var(--primary)',
  textDecoration: 'none',
  fontWeight: 500,
});
globalStyle('.auth-links a:hover, .auth-inline-link:hover', { textDecoration: 'underline' });
globalStyle('.auth-inline-link', { border: 0, padding: 0, background: 'none', fontSize: 13 });
globalStyle('.auth-note', { fontSize: 12, color: 'var(--muted)', textAlign: 'center' });
globalStyle('.terms-list', {
  display: 'grid',
  gap: 4,
  padding: 4,
  border: '1px solid var(--line)',
  borderRadius: 12,
});
globalStyle('.terms-row', {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  minHeight: 40,
  padding: '8px 12px',
  borderRadius: 8,
  fontSize: 14,
  cursor: 'pointer',
});
globalStyle('.terms-row:hover', { background: 'var(--bg)' });
globalStyle('.terms-row.all', {
  fontWeight: 500,
  borderBottom: '1px solid var(--line)',
  borderRadius: '8px 8px 0 0',
});
globalStyle('.terms-row input', {
  width: 18,
  height: 18,
  margin: 0,
  accentColor: 'var(--primary)',
});
globalStyle('.terms-row small', { marginLeft: 'auto', fontSize: 12, color: 'var(--muted)' });
