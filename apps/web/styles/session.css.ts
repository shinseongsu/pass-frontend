import { globalStyle } from '@vanilla-extract/css';

// Waiting for the login check, and the logged-in user's name and logout button.
globalStyle('.session-wait', {
  minHeight: '100dvh',
  display: 'grid',
  placeItems: 'center',
  alignContent: 'center',
  gap: 12,
  color: 'var(--muted)',
  fontSize: 13,
});
globalStyle('.user-menu', { display: 'flex', alignItems: 'center', gap: 4 });
globalStyle('.user-name', {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  maxWidth: 180,
  minHeight: 44,
  padding: '0 12px',
  borderRadius: 12,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: 15,
  fontWeight: 500,
  color: 'var(--secondary)',
  textDecoration: 'none',
});
globalStyle('.user-name:hover', { color: 'var(--ink)', background: 'var(--canvas)' });
globalStyle('.sr-only', {
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
});
