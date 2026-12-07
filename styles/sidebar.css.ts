import { globalStyle } from '@vanilla-extract/css';

globalStyle('.sidebar', {
  position: 'fixed',
  top: 'var(--topbar)',
  left: 0,
  bottom: 0,
  width: 'var(--sidebar)',
  padding: '32px 16px 24px',
  display: 'flex',
  flexDirection: 'column',
  zIndex: 15,
  overflowY: 'auto',
  background: 'var(--surface)',
  borderRight: '1px solid var(--line)',
});
globalStyle('.section-label', {
  display: 'block',
  margin: '0 16px 12px',
  fontSize: 12,
  color: 'var(--muted)',
});
globalStyle('.nav-item', {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  width: '100%',
  minHeight: 40,
  padding: '8px 16px',
  border: 0,
  borderRadius: 8,
  background: 'transparent',
  textAlign: 'left',
  fontSize: 14,
  fontWeight: 500,
});
globalStyle('.nav-item.active', { color: 'var(--primary)', background: 'var(--soft)' });
globalStyle('.nav-item:hover', { background: 'var(--soft)' });
globalStyle('.sidebar-bottom', { marginTop: 'auto', padding: '0 16px' });
globalStyle('.help-button', {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  minHeight: 40,
  padding: '8px 0',
  border: 0,
  background: 'none',
  fontSize: 13,
  color: 'var(--secondary)',
});
globalStyle('.help-button:hover', { color: 'var(--primary)' });
globalStyle('.broker-label', {
  fontSize: 12,
  color: 'var(--muted)',
  borderTop: '1px solid var(--line)',
  paddingTop: 16,
  marginTop: 16,
});
globalStyle('.broker-label span', { display: 'block', marginTop: 4 });
globalStyle('.main-content', {
  marginLeft: 'var(--sidebar)',
  padding: '28px 32px 32px',
  maxWidth: 1800,
});
