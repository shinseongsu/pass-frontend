import { globalStyle } from '@vanilla-extract/css';

// Charts are plain SVG drawn from real values. Up is red, down is indigo, the opening line is dashed grey.
globalStyle('.trend-line', { width: 240, height: 64, flexShrink: 1, '@media': { '(max-width:600px)': { width: '100%' } } });
globalStyle('.trend-stroke', { fill: 'none', strokeWidth: 2.5, strokeLinejoin: 'round', strokeLinecap: 'round' });
globalStyle('.trend-line.up .trend-stroke', { stroke: 'var(--red)' });
globalStyle('.trend-line.down .trend-stroke', { stroke: 'var(--blue)' });
globalStyle('.trend-line.up .trend-area', { fill: 'var(--red-soft)' });
globalStyle('.trend-line.down .trend-area', { fill: 'var(--blue-soft)' });
globalStyle('.trend-line.up .trend-dot', { fill: 'var(--red)' });
globalStyle('.trend-line.down .trend-dot', { fill: 'var(--blue)' });
globalStyle('.chart-base', { stroke: 'var(--line-strong)', strokeWidth: 1.5, strokeDasharray: '4 4' });
globalStyle('.chart-cross', { stroke: 'var(--line-strong)', strokeWidth: 1 });

globalStyle('.returns-chart', { margin: 0, display: 'grid', gap: 8 });
globalStyle('.returns-chart svg', { width: '100%', height: 240, display: 'block', touchAction: 'none' });
globalStyle('.chart-line', { fill: 'none', stroke: 'var(--primary)', strokeWidth: 2.5, strokeLinejoin: 'round' });
globalStyle('.chart-area', { fill: 'var(--soft)' });
globalStyle('.chart-readout', { minHeight: 24, fontSize: 15, fontWeight: 700 });
globalStyle('.chart-empty', { padding: '32px 0' });
globalStyle('.chart-axis', { display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--muted)' });

globalStyle('.bars svg', { width: '100%', height: 120, display: 'block' });
globalStyle('.bar-up', { fill: 'var(--red)' });
globalStyle('.bar-down', { fill: 'var(--blue)' });
globalStyle('.bar-zero', { stroke: 'var(--line-strong)', strokeWidth: 1 });

// Today's range of one instrument: low ── marker (now) ── high.
globalStyle('.day-range', { display: 'grid', gap: 10 });
globalStyle('.range-track', { position: 'relative', height: 8, borderRadius: 4, background: 'var(--fill)' });
globalStyle('.range-fill', { position: 'absolute', top: 0, bottom: 0, borderRadius: 4, background: 'var(--soft)' });
globalStyle('.range-now', {
  position: 'absolute',
  top: -5,
  width: 18,
  height: 18,
  marginLeft: -9,
  borderRadius: '50%',
  border: '3px solid var(--surface)',
  background: 'var(--primary)',
  boxShadow: '0 1px 4px #161b2233',
});
globalStyle('.range-ends', { display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'var(--muted)' });
globalStyle('.range-ends strong', { display: 'block', fontSize: 16, color: 'var(--ink)', fontWeight: 700 });
globalStyle('.range-ends > span:last-child', { textAlign: 'right' });

// 장 마감 기록 as a list: the date and the day's realized profit, then the total and its change.
globalStyle('.close-list', { display: 'grid', margin: 0, padding: 0, listStyle: 'none' });
globalStyle('.close-list li', { display: 'flex', justifyContent: 'space-between', gap: 16, padding: '14px 0', borderTop: '1px solid var(--line)' });
globalStyle('.close-list li:first-child', { borderTop: 0 });
globalStyle('.close-main, .close-side', { display: 'grid', gap: 2 });
globalStyle('.close-side', { textAlign: 'right', fontSize: 14, fontWeight: 600 });
globalStyle('.close-side strong', { fontSize: 16, fontWeight: 700 });
globalStyle('.close-date', { fontSize: 16, fontWeight: 600 });
globalStyle('.close-pnl', { fontSize: 14, color: 'var(--muted)' });
