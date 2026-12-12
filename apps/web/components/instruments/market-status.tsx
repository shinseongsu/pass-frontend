'use client';
import { Clock3 } from 'lucide-react';
import { useMarketTime } from '@/hooks/use-market-time';

function One({ market, label }: { market: 'DOMESTIC' | 'OVERSEAS'; label: string }) {
  const { line } = useMarketTime(market);
  return (
    <p>
      <span className="icon-tile" aria-hidden="true">
        <Clock3 />
      </span>
      <span>
        <strong>{label}</strong> {line ?? '—'}
      </span>
    </p>
  );
}

/** One line per market instead of the whole timetable: is it open, when it closes or opens next (A8). */
export function MarketStatus() {
  return (
    <section className="panel market-status" aria-label="장 상태">
      <h2 className="section-title">장 상태</h2>
      <One market="DOMESTIC" label="국내" />
      <One market="OVERSEAS" label="미국" />
      <p className="muted-note">주문은 정규장에만 받아요 · 시각은 한국 시간이에요</p>
    </section>
  );
}
