import { globalStyle } from '@vanilla-extract/css';

globalStyle('.topbar', {
  height: 'var(--topbar)',
  position: 'sticky',
  top: 0,
  zIndex: 20,
  display: 'flex',
  alignItems: 'center',
  gap: 24,
  padding: '0 32px',
  background: 'var(--surface)',
  borderBottom: '1px solid var(--line)',
});
globalStyle('.brand', {
  width: 208,
  display: 'flex',
  alignItems: 'baseline',
  gap: 16,
  flexShrink: 0,
});
globalStyle('.brand-name', {
  fontSize: 28,
  lineHeight: 1,
  fontWeight: 600,
  letterSpacing: '-0.02em',
});
globalStyle('.brand-caption', { fontSize: 12, color: 'var(--muted)' });
globalStyle('.environment-switch', {
  display: 'grid',
  gridTemplateColumns: 'repeat(4,1fr)',
  margin: '0 auto',
  padding: 4,
  gap: 4,
  borderRadius: 12,
  background: 'var(--bg)',
  border: '1px solid var(--line)',
});
globalStyle('.environment-button', {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: 36,
  padding: '8px 16px',
  border: '1px solid transparent',
  borderRadius: 8,
  background: 'transparent',
  color: 'var(--secondary)',
  fontSize: 13,
  fontWeight: 400,
  whiteSpace: 'nowrap',
});
globalStyle('.environment-button:hover', { background: 'var(--surface)' });
globalStyle('.environment-button.selected', {
  color: 'var(--primary)',
  background: 'var(--surface)',
  borderColor: 'var(--line)',
  fontWeight: 500,
  boxShadow: '0 1px 2px #20252d0a',
});
globalStyle('.environment-button.selected.live', { color: '#8a5819', borderColor: '#ddc7a8' });
globalStyle('.read-only', {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  fontSize: 12,
  color: 'var(--muted)',
  whiteSpace: 'nowrap',
});
