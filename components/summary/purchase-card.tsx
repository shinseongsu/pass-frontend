'use client';
import { useDashboard } from '@/hooks/use-dashboard';
import { formatMoney } from '@/lib/format';

export function PurchaseCard() {
  const { selected, data, busy, summary } = useDashboard();
  return (
    <>
      <article className="summary-card">
        <div className="card-label">
          <span>매입금액</span>
        </div>
        {busy && !data ? (
          <div className="skeleton skeleton-value" />
        ) : (
          <div className="card-value">
            {formatMoney(summary?.purchaseAmount, selected.currency)}
          </div>
        )}
        <div className="card-foot">
          <span>보유주식 매입 기준</span>
        </div>
      </article>
    </>
  );
}
