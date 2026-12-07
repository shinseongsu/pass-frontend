'use client';
import { useDashboard } from '@/hooks/use-dashboard';
import { formatMoney } from '@/lib/format';
import { Wallet } from 'lucide-react';

export function ValuationCard() {
  const { selected, data, busy, summary } = useDashboard();
  return (
    <>
      <article className="summary-card featured">
        <div className="card-label">
          <span>보유주식 평가금액</span>
          <Wallet />
        </div>
        {busy && !data ? (
          <div className="skeleton skeleton-value" />
        ) : (
          <div className="hero-value">{formatMoney(summary?.valuation, selected.currency)}</div>
        )}
        <div className="card-foot">조회 시점의 주식 평가액</div>
      </article>
    </>
  );
}
