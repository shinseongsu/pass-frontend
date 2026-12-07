import { globalStyle } from '@vanilla-extract/css';

globalStyle('.brand-mark', {
  display: 'grid',
  placeItems: 'center',
  width: 36,
  height: 36,
  borderRadius: 12,
  background: 'var(--primary)',
  color: 'white',
  flexShrink: 0,
});
globalStyle('.environment-switch', { position: 'relative', gap: 0 });
globalStyle('.environment-indicator', {
  position: 'absolute',
  inset: '4px auto 4px 4px',
  width: 'calc((100% - 8px) / 4)',
  background: 'var(--primary)',
  borderRadius: 8,
  transition: 'transform 220ms var(--ease), background 180ms var(--ease)',
  pointerEvents: 'none',
});
globalStyle('.environment-indicator.live', { background: '#875819' });
globalStyle('.environment-button', { position: 'relative', zIndex: 1 });
globalStyle('.environment-button.selected,.environment-button.selected.live', {
  background: 'transparent',
  color: 'white',
  borderColor: 'transparent',
  boxShadow: 'none',
});
globalStyle('.environment-button:not(.selected):hover', { background: 'var(--soft)' });
globalStyle('.breadcrumb', {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  color: 'var(--muted)',
  fontSize: 12,
  marginBottom: 20,
});
globalStyle('.breadcrumb svg', { width: 12, height: 12 });
globalStyle('.mode-badge', {
  padding: '6px 12px',
  borderRadius: 8,
  color: 'var(--primary)',
  background: 'var(--soft)',
  fontSize: 12,
  whiteSpace: 'nowrap',
});
globalStyle('.mode-badge.live', { background: '#fcf2e4', color: '#875819' });
globalStyle('.sidebar-divider', { height: 1, margin: '24px 16px', background: 'var(--line)' });
globalStyle('.future-menu', {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  minHeight: 44,
  padding: '8px 16px',
  width: '100%',
  border: 0,
  background: 'none',
  textAlign: 'left',
  fontSize: 13,
});
globalStyle('.future-menu:disabled', { opacity: 1, cursor: 'not-allowed', color: 'var(--muted)' });
globalStyle('.future-menu small', { marginLeft: 'auto', fontSize: 11, whiteSpace: 'nowrap' });
globalStyle('.broker-card', {
  padding: 16,
  border: '1px solid var(--line)',
  borderRadius: 12,
  background: 'var(--bg)',
  marginBottom: 16,
});
globalStyle('.broker-card > svg', { color: 'var(--primary)', display: 'block', marginBottom: 12 });
globalStyle('.broker-card strong', { display: 'block', fontWeight: 700, fontSize: 13 });
globalStyle('.broker-card p', { color: 'var(--muted)', fontSize: 12, marginTop: 4 });
globalStyle('.broker-status', {
  display: 'inline-block',
  color: 'var(--primary)',
  background: 'var(--soft)',
  padding: '4px 8px',
  borderRadius: 6,
  fontSize: 11,
  marginTop: 12,
});
globalStyle('.broker-status.error', { color: '#875819', background: '#fcf2e4' });
globalStyle('.account-notes', {
  display: 'grid',
  gridTemplateColumns: '1.3fr 1fr',
  gap: 16,
  paddingTop: 24,
});
globalStyle('.account-info-card', {
  display: 'flex',
  gap: 12,
  alignItems: 'flex-start',
  padding: 20,
  borderRadius: 12,
  border: '1px solid var(--line)',
  background: 'var(--surface)',
});
globalStyle('.account-info-card > svg', { color: 'var(--muted)' });
globalStyle('.account-info-card h3', { fontSize: 13, fontWeight: 700 });
globalStyle('.account-info-card p', { lineHeight: 1.7 });
globalStyle('.account-info-card.safety', { background: 'var(--soft)', borderColor: '#d7e5fb' });
globalStyle('.account-info-card.safety > svg', { color: 'var(--primary)' });
globalStyle('.heading-actions', {
  '@media': { '(max-width:900px)': { flexDirection: 'column', alignItems: 'flex-end', gap: 8 } },
});
globalStyle('.account-notes', {
  '@media': { '(max-width:900px)': { gridTemplateColumns: '1fr' } },
});
globalStyle('.brand-caption,.read-only', {
  '@media': { '(min-width:901px) and (max-width:1279px)': { display: 'none' } },
});
globalStyle('.brand', {
  '@media': { '(min-width:901px) and (max-width:1279px)': { width: 'auto' } },
});
