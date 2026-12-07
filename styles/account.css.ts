import { globalStyle } from '@vanilla-extract/css';

globalStyle('.page-heading', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 24,
  marginBottom: 32,
});
globalStyle('h1', { fontSize: 28, lineHeight: 1.4, fontWeight: 700, letterSpacing: '-0.01em' });
globalStyle('.page-heading p', { marginTop: 8, color: 'var(--secondary)', fontSize: 14 });
globalStyle('.heading-actions', { display: 'flex', alignItems: 'center', gap: 12 });
globalStyle('.refresh-button', { whiteSpace: 'nowrap' });
globalStyle('.account-strip', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 16,
  marginBottom: 16,
});
globalStyle('.account-strip-title', {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  fontSize: 13,
  color: 'var(--secondary)',
});
globalStyle('.account-strip-title strong', { fontWeight: 500 });
globalStyle('.currency-label', { fontSize: 12, color: 'var(--muted)', whiteSpace: 'nowrap' });
globalStyle('.account-notes', { padding: '24px 0 0', color: 'var(--muted)', fontSize: 12 });
globalStyle('.account-notes h3', {
  fontSize: 12,
  fontWeight: 500,
  color: 'var(--secondary)',
  marginBottom: 8,
});
globalStyle('.account-notes p + p', { marginTop: 4 });
