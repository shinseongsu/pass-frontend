'use client';
import { useState } from 'react';
import { formatMoney } from '@pass/api-client';

export type Point = { date: string; total: number };
type Props = { points: Point[]; opening: number | null; currency: string };

const W = 680;
const H = 240;
const PAD = 12;

/**
 * Total assets per close as one line, the opening cash as a dashed line (원금). Plain SVG, no chart library. Pointing at
 * the graph shows that day's value; the same numbers are in the table below for anyone who cannot see the graph.
 */
export function ReturnsChart({ points, opening, currency }: Props) {
  const [hover, setHover] = useState<number | null>(null);
  if (points.length < 2) {
    return <p className="muted-note chart-empty">기록이 이틀 이상 쌓이면 그래프로 보여 드려요</p>;
  }
  const values = points.map((p) => p.total).concat(opening == null ? [] : [opening]);
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const span = hi - lo || Math.max(hi * 0.01, 1);
  const x = (i: number) => PAD + (i * (W - PAD * 2)) / (points.length - 1);
  const y = (v: number) => H - PAD - ((v - lo) / span) * (H - PAD * 2);
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.total).toFixed(1)}`).join(' ');
  const area = `${path} L${x(points.length - 1).toFixed(1)},${H} L${x(0).toFixed(1)},${H} Z`;
  const shown = hover == null ? null : points[hover];
  const pick = (event: React.PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - box.left) / box.width;
    setHover(Math.max(0, Math.min(points.length - 1, Math.round(ratio * (points.length - 1)))));
  };
  return (
    <figure className="returns-chart">
      <p className="chart-readout" aria-live="polite">
        {shown ? `${shown.date} · ${formatMoney(String(shown.total), currency)}` : '그래프를 가리키면 그날 총자산을 보여 드려요'}
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img"
        aria-label={`총자산 ${points[0].date}부터 ${points.at(-1)!.date}까지`}
        onPointerMove={pick} onPointerLeave={() => setHover(null)}>
        {opening != null && (
          <line className="chart-base" x1={0} x2={W} y1={y(opening)} y2={y(opening)} vectorEffect="non-scaling-stroke" />
        )}
        <path className="chart-area" d={area} />
        <path className="chart-line" d={path} vectorEffect="non-scaling-stroke" />
        {hover != null && (
          <line className="chart-cross" x1={x(hover)} x2={x(hover)} y1={0} y2={H} vectorEffect="non-scaling-stroke" />
        )}
      </svg>
      <div className="chart-axis" aria-hidden="true">
        <span>{points[0].date}</span>
        <span>{points.at(-1)!.date}</span>
      </div>
      <figcaption className="muted-note">
        실선 총자산 · 점선 시작 금액{opening != null && ` ${formatMoney(String(opening), currency)}`}
      </figcaption>
    </figure>
  );
}
