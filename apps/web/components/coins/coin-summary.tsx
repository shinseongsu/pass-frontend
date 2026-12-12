import {
  formatWon,
  sinceStart,
  formatRate,
  tone,
  type VirtualBalance,
  type VirtualTerms,
} from '@pass/api-client';

type Props = {
  balance: VirtualBalance | null;
  terms: VirtualTerms | null;
  loading: boolean;
  round?: number;
};

/** 코인 계좌 얼마예요? Total in won (cut below one won, C-6), the change since the opening cash, cash and coin value. */
export function CoinSummary({ balance, terms, loading, round = 1 }: Props) {
  const summary = balance?.summary;
  const gain = sinceStart(summary?.totalAssets, terms?.openingCash.CRYPTO);
  const amount = gain ? String(gain.amount) : null;
  return (
    <section className="panel account-summary" aria-label="코인 계좌 요약" aria-busy={loading}>
      <p className="summary-label">
        코인 계좌 · 연습용 가상 돈{round > 1 ? ` · ${round}회차` : ''}
      </p>
      <p className="summary-hero">{formatWon(summary?.totalAssets ?? null)}</p>
      <p className="summary-change">
        <span className="summary-change-label">시작 금액보다</span>
        <span className={tone(amount)}>
          {gain ? `${formatWon(amount, true)} (${formatRate(String(gain.rate))})` : '—'}
        </span>
      </p>
      <dl className="summary-facts">
        <div>
          <dt>주문 가능 원화</dt>
          <dd>{formatWon(summary?.cash ?? null)}</dd>
        </div>
        <div>
          <dt>코인 평가금</dt>
          <dd>{formatWon(summary?.valuation ?? null)}</dd>
        </div>
      </dl>
    </section>
  );
}
