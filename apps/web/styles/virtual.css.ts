import { globalStyle } from '@vanilla-extract/css';

// Virtual account: the summary is shared with the securities account; these are the rules, tables and daily closes.
globalStyle('.account-rules', { marginTop: 16, fontSize: 14 });
globalStyle('.account-rules summary', {
  width: 'fit-content',
  color: 'var(--muted)',
  cursor: 'pointer',
});
globalStyle('.account-rules[open] summary', { marginBottom: 8 });
globalStyle('.account-rules .summary-facts', { marginTop: 0, marginBottom: 8 });
globalStyle('.virtual-section', { display: 'grid', gap: 12 });
globalStyle('.table-scroll-x', { overflowX: 'auto' });
globalStyle('.virtual-table', { width: '100%', borderCollapse: 'collapse', fontSize: 15 });
globalStyle('.virtual-table th', {
  textAlign: 'left',
  padding: '8px 12px',
  fontSize: 13,
  fontWeight: 400,
  color: 'var(--muted)',
  borderBottom: '1px solid var(--line)',
  whiteSpace: 'nowrap',
});
globalStyle('.virtual-table td', {
  padding: '14px 12px',
  verticalAlign: 'top',
  whiteSpace: 'nowrap',
});
globalStyle('.virtual-table th:first-child, .virtual-table td:first-child', { paddingLeft: 0 });
globalStyle('.virtual-table th:not(:first-child), .virtual-table td:not(:first-child)', {
  textAlign: 'right',
});
