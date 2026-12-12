const W = 680;
const H = 120;

type Bar = { date: string; change: number };

/**
 * 날마다 얼마나 늘고 줄었어요? One bar per close against the close before: up red above the line, down indigo below.
 * Only days whose change is known are drawn (the first close has nothing to compare with). The list below has the numbers.
 */
export function ChangeBars({ bars, label }: { bars: Bar[]; label: string }) {
  if (bars.length < 2) return null;
  const top = Math.max(...bars.map((b) => Math.abs(b.change)), 1);
  const slot = W / bars.length;
  const width = Math.max(2, Math.min(24, slot * 0.6));
  const mid = H / 2;
  return (
    <figure className="bars returns-chart">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={label}>
        <line className="bar-zero" x1={0} x2={W} y1={mid} y2={mid} vectorEffect="non-scaling-stroke" />
        {bars.map((bar, i) => {
          const h = Math.max(1.5, (Math.abs(bar.change) / top) * (mid - 4));
          const up = bar.change >= 0;
          return (
            <rect key={bar.date} className={up ? 'bar-up' : 'bar-down'} rx={2}
              x={i * slot + (slot - width) / 2} y={up ? mid - h : mid} width={width} height={h} />
          );
        })}
      </svg>
      <figcaption className="muted-note">막대 하나가 하루예요 · 빨강은 전날보다 늘었고 남색은 줄었어요</figcaption>
    </figure>
  );
}
