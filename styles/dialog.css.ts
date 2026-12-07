import { globalStyle } from '@vanilla-extract/css';

globalStyle('.dialog-backdrop', {
  position: 'fixed',
  inset: 0,
  zIndex: 100,
  display: 'grid',
  placeItems: 'center',
  background: '#20252d66',
  padding: 24,
});
globalStyle('.help-dialog', {
  position: 'relative',
  width: 440,
  maxWidth: '100%',
  padding: 32,
  background: 'var(--surface)',
  border: '1px solid var(--line)',
  borderRadius: 16,
  boxShadow: '0 8px 24px #20252d14',
});
globalStyle('.help-dialog h2', { marginBottom: 24, fontSize: 20, fontWeight: 700 });
globalStyle('.help-dialog p', {
  fontSize: 14,
  color: 'var(--secondary)',
  lineHeight: 1.7,
  marginBottom: 16,
});
globalStyle('.dialog-close', { position: 'absolute', top: 12, right: 12 });
globalStyle('.primary-button', { width: '100%', marginTop: 8 });
