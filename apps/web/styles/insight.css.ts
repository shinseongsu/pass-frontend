import { globalStyle } from '@vanilla-extract/css';

// 공시 (17단계): the finder's left column holds stocks then disclosures; one disclosure reads like a document.
globalStyle('.finder-main', { display: 'grid', gap: 16, minWidth: 0, '@media': { '(max-width:720px)': { gap: 12 } } });
globalStyle('.disclosure-snippet', {
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  marginTop: 4,
  color: 'var(--secondary)',
});
globalStyle('.disclosure-page', { display: 'grid', gap: 16, maxWidth: 760, margin: '0 auto', width: '100%' });
globalStyle('.disclosure-head', { display: 'grid', gap: 8 });
globalStyle('.disclosure-title', { margin: 0, fontSize: 22, lineHeight: 1.4, fontWeight: 700, wordBreak: 'keep-all' });
globalStyle('.disclosure-body', {
  margin: 0,
  whiteSpace: 'pre-wrap',
  wordBreak: 'break-word',
  fontSize: 15,
  lineHeight: 1.7,
  color: 'var(--ink)',
});
globalStyle('.source-link', {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  marginTop: 16,
  fontSize: 15,
  fontWeight: 600,
  color: 'var(--primary)',
});
globalStyle('.source-link svg', { width: 16, height: 16 });
globalStyle('.peer-line', { display: 'grid', gap: 8, marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--line)' });
globalStyle('.peer-list', { display: 'flex', flexWrap: 'wrap', gap: 8, margin: 0, padding: 0, listStyle: 'none' });
globalStyle('.peer-list a, .peer-list span', {
  display: 'inline-block',
  padding: '6px 12px',
  borderRadius: 8,
  background: 'var(--fill)',
  color: 'var(--ink)',
  fontSize: 14,
  fontWeight: 500,
});
globalStyle('.peer-list a', { textDecoration: 'none' });
globalStyle('.peer-list a:hover', { background: 'var(--line)' });
// Small labels inside the stock's 공시 panel: the schedule, then the filings.
globalStyle('.group-title', { margin: '16px 0 4px', fontSize: 14, fontWeight: 600, color: 'var(--secondary)' });
