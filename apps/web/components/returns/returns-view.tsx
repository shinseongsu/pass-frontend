'use client';
import { useState } from 'react';
import { useAtom } from 'jotai';
import { Segmented } from '@pass/ds-web';
import { formatMoney, formatRate, marketToday, sinceStart, tone } from '@pass/api-client';
import { virtualMarketAtom } from '@pass/state';
import { ChangeBars } from '@/components/charts/change-bars';
import { AppShell } from '@/components/layout/app-shell';
import { markets } from '@/components/virtual/virtual-view';
import { useVirtualAccount } from '@/hooks/use-virtual-account';
import { useVirtualDaily } from '@/hooks/use-virtual-daily';
import { ReturnsChart, type Point } from './returns-chart';
import { ReturnsTable, withChange } from './returns-table';

const periods = [
  { id: 7, label: '1주' },
  { id: 30, label: '1달' },
  { id: 90, label: '3달' },
  { id: 366, label: '1년' },
];

/** 수익 기록 (A3): return since the start, the total-assets graph with the opening line, daily changes and the closes. */
export function ReturnsView() {
  const [market, setMarket] = useAtom(virtualMarketAtom);
  const [days, setDays] = useState(30);
  const { overview, accountId, balance } = useVirtualAccount();
  const { closes, failed, loaded, retry } = useVirtualDaily(accountId, days);
  const currency = market === 'DOMESTIC' ? 'KRW' : 'USD';
  const openingText = overview?.terms.openingCash[market] ?? null;
  const opening = openingText == null ? null : Number(openingText);
  const total = balance?.summary.totalAssets ?? null;
  const gain = sinceStart(total, openingText);
  // Today's value joins the line as its last point until today's close is written.
  const points: Point[] = closes.filter((c) => c.totalAssets != null).map((c) => ({ date: c.tradeDate, total: Number(c.totalAssets) }));
  const today = marketToday(market);
  if (total != null && points.at(-1)?.date !== today) points.push({ date: `${today} (지금)`, total: Number(total) });
  const bars = withChange(closes).flatMap(({ close, change }) => (change == null ? [] : [{ date: close.tradeDate, change: Number(change) }]));
  return (
    <AppShell>
      <div className="returns-column">
        <div className="page-head">
          <h1 className="page-title">수익 기록</h1>
          <Segmented label="시장" items={markets} value={market} onChange={setMarket} />
        </div>
        <section className="panel account-summary" aria-label="시작 금액 대비">
          <p className="summary-label">시작 금액보다</p>
          <p className={`summary-hero ${gain ? tone(String(gain.amount)) : ''}`}>
            {gain ? formatMoney(String(gain.amount), currency, true) : '—'}
          </p>
          <p className="muted-note">
            {gain ? `${formatRate(String(gain.rate))} · ` : ''}
            {formatMoney(openingText, currency)}으로 시작했어요
          </p>
        </section>
        <section className="panel" aria-label="총자산 그래프">
          <div className="panel-head">
            <h2 className="section-title">총자산</h2>
            <Segmented label="기간" items={periods} value={days} onChange={setDays} />
          </div>
          <ReturnsChart points={points} opening={opening} currency={currency} />
          <ChangeBars bars={bars} label={`하루 변화 ${bars.length}일`} />
        </section>
        <section className="panel" aria-label="장 마감 기록">
          <h2 className="section-title">장 마감 기록</h2>
          {failed ? (
            <p className="muted-note">
              기록을 불러오지 못했어요{' '}
              <button type="button" className="text-button" onClick={retry}>다시 시도</button>
            </p>
          ) : loaded && closes.length === 0 ? (
            <p className="muted-note">첫 장 마감 뒤부터 기록해요 · 장이 끝나고 30분 뒤에 그날 값을 적어요</p>
          ) : (
            <ReturnsTable closes={closes} />
          )}
        </section>
      </div>
    </AppShell>
  );
}
