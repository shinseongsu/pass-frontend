import Link from 'next/link';
import type { ReactNode } from 'react';
import { ChartLine } from 'lucide-react';
import {
  formatMoney,
  formatRate,
  sinceStart,
  todayGain,
  tone,
  type DailyClose,
  type Gain,
  type VirtualBalance,
  type VirtualTerms,
} from '@pass/api-client';
import { TrendLine } from '@/components/charts/trend-line';

type Props = {
  balance: VirtualBalance | null;
  terms: VirtualTerms | null;
  closes: DailyClose[];
  market: 'DOMESTIC' | 'OVERSEAS';
  loading: boolean;
  /** 회차 (B4): named only after a reset, so a first account reads as before. */
  round?: number;
  /** The market switch, set above the total. */
  head?: ReactNode;
};

function GainLine({ label, gain, currency }: { label: string; gain: Gain; currency: string }) {
  const sign = gain ? String(gain.amount) : null;
  return (
    <p className="summary-change">
      <span className="summary-change-label">{label}</span>
      <span className={tone(sign)}>
        {gain ? `${formatMoney(sign, currency, true)} (${formatRate(String(gain.rate))})` : '—'}
      </span>
    </p>
  );
}

/**
 * 내 돈 지금 얼마예요? Total assets set large, then two comparisons: against the opening cash and against the last close
 * (A3·B8, this market only), and a small line of the real daily closes. Cash and stock value are quiet facts.
 */
export function VirtualSummary({ balance, terms, closes, market, loading, round = 1, head }: Props) {
  const currency = market === 'DOMESTIC' ? 'KRW' : 'USD';
  const summary = balance?.summary;
  const opening = terms?.openingCash[market];
  const trend = closes.flatMap((c) => (c.totalAssets == null ? [] : [Number(c.totalAssets)]));
  if (summary?.totalAssets != null && trend.length > 0) trend.push(Number(summary.totalAssets));
  return (
    <section className="panel account-summary" aria-label="가상계좌 요약" aria-busy={loading}>
      {head}
      <div className="summary-top">
        <div className="summary-figures">
          <p className="summary-label">총자산 · 연습용 가상 돈{round > 1 ? ` · ${round}회차` : ''}</p>
          <p className="summary-hero">{formatMoney(summary?.totalAssets ?? null, currency)}</p>
          <GainLine label="시작 금액보다" gain={sinceStart(summary?.totalAssets, opening)} currency={currency} />
          <GainLine label="오늘" gain={todayGain(summary?.totalAssets, closes, market)} currency={currency} />
        </div>
        <TrendLine values={trend} baseline={opening == null ? null : Number(opening)} label="최근 총자산 흐름" />
      </div>
      <dl className="summary-facts">
        <div>
          <dt>주문 가능 금액</dt>
          <dd>{formatMoney(summary?.cash ?? null, currency)}</dd>
        </div>
        <div>
          <dt>보유 평가금</dt>
          <dd>{formatMoney(summary?.valuation ?? null, currency)}</dd>
        </div>
      </dl>
      <Link href="/returns" className="row-link">
        <ChartLine aria-hidden="true" />
        <span>수익 기록 ›</span>
      </Link>
    </section>
  );
}
