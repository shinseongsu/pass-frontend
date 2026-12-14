'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ListRow, SymbolMark } from '@pass/ds-web';
import { fetchDisclosureRanking, type DisclosureRanking as Ranking } from '@pass/api-client';

/**
 * 공시가 많은 종목 (07 C9 랭킹, 17단계): stocks with the most disclosures in the last days, domestic list only. Not a price
 * ranking (시세는 다른 사용자에게 보이지 않음), so it says what it counts. Hidden when empty or unreadable.
 */
export function DisclosureRanking() {
  const [ranking, setRanking] = useState<Ranking | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    void fetchDisclosureRanking('DOMESTIC', { signal: controller.signal }).then((answer) => {
      if (!controller.signal.aborted && answer.ok) setRanking(answer.data);
    });
    return () => controller.abort();
  }, []);
  if (!ranking || ranking.items.length === 0) return null;
  return (
    <section className="panel" aria-label="공시가 많은 종목">
      <div className="panel-head">
        <h2 className="section-title">공시가 많은 종목</h2>
        <span className="muted-note">최근 {ranking.windowDays}일 · 국내</span>
      </div>
      <ol className="row-list">
        {ranking.items.map((row) => (
          <li key={row.symbol}>
            <ListRow
              as={Link}
              href={`/instruments/KRX/${encodeURIComponent(row.symbol)}`}
              leading={<SymbolMark name={row.name ?? row.symbol} symbol={row.symbol} />}
              title={row.name ?? row.symbol}
              subtitle={`${row.rank}위 · ${row.symbol}`}
              value={`${row.count}건`}
            />
          </li>
        ))}
      </ol>
    </section>
  );
}
