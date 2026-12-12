const W = 240;
const H = 64;
const PAD = 4;

type Props = { values: number[]; label: string; baseline?: number | null };

/**
 * A small line of real values (daily closes + now) beside a big number. Nothing is drawn with fewer than two points.
 * The line is up-red or down-indigo by its last value against the first (or the baseline when given).
 */
export function TrendLine({ values, label, baseline = null }: Props) {
  if (values.length < 2) return null;
  const all = baseline == null ? values : values.concat(baseline);
  const lo = Math.min(...all);
  const hi = Math.max(...all);
  const span = hi - lo || Math.max(Math.abs(hi) * 0.01, 1);
  const x = (i: number) => PAD + (i * (W - PAD * 2)) / (values.length - 1);
  const y = (v: number) => H - PAD - ((v - lo) / span) * (H - PAD * 2);
  const line = values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${line} L${x(values.length - 1).toFixed(1)},${H} L${x(0).toFixed(1)},${H} Z`;
  const up = values.at(-1)! >= (baseline ?? values[0]);
  return (
    <svg className={`trend-line ${up ? 'up' : 'down'}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none"
      role="img" aria-label={label}>
      <path className="trend-area" d={area} />
      {baseline != null && (
        <line className="chart-base" x1={0} x2={W} y1={y(baseline)} y2={y(baseline)} vectorEffect="non-scaling-stroke" />
      )}
      <path className="trend-stroke" d={line} vectorEffect="non-scaling-stroke" />
      <circle className="trend-dot" cx={x(values.length - 1)} cy={y(values.at(-1)!)} r={3.5} />
    </svg>
  );
}
