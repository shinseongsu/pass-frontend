'use client';
import { formatMoney, formatRate, tone } from '@pass/api-client';
import { useDashboard } from '@/hooks/use-dashboard';

/**
 * The one figure that matters (stock valuation) set large, the profit against what was paid under it, and the two
 * remaining totals as quiet facts. US accounts have no cash figure from the broker, so it is left out there.
 */
export function AccountSummary() {
  const { selected, data, busy, summary } = useDashboard();
  const currency = selected.currency;
  const loading = busy && !data;
  return (
    <section className="account-summary" aria-label="계좌 요약" aria-busy={busy}>
      <p className="summary-label">보유주식 평가금액</p>
      {loading ? (
        <div className="skeleton summary-skeleton" />
      ) : (
        <p className="summary-hero">{formatMoney(summary?.valuation, currency)}</p>
      )}
      <p className="summary-change">
        <span className="summary-change-label">평가손익</span>
        <span className={tone(summary?.profit)}>
          {formatMoney(summary?.profit, currency, true)} ({formatRate(summary?.profitRate)})
        </span>
      </p>
      <dl className="summary-facts">
        <div>
          <dt>매입금액</dt>
          <dd>{formatMoney(summary?.purchaseAmount, currency)}</dd>
        </div>
        {selected.market === 'KR' && (
          <div>
            <dt>예수금</dt>
            <dd>{formatMoney(summary?.cash, currency)}</dd>
          </div>
        )}
      </dl>
    </section>
  );
}
