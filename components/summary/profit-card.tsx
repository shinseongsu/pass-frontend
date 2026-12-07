'use client';
import { useDashboard } from '@/hooks/use-dashboard';
import { formatMoney, formatRate, tone } from '@/lib/format';
import { ChartNoAxesCombined } from 'lucide-react';

export function ProfitCard() {
  const { selected, data, busy, summary } = useDashboard();
  return (
    <>
      <article className="summary-card profit-card">
        <div className="card-label">
          <span>평가손익</span>
          <ChartNoAxesCombined />
        </div>
        {busy && !data ? (
          <div className="skeleton skeleton-value" />
        ) : (
          <div className={`card-value ${tone(summary?.profit)}`}>
            {formatMoney(summary?.profit, selected.currency, true)}
          </div>
        )}
        <div className="card-foot">
          <span className={`rate-badge ${tone(summary?.profitRate)}`}>
            {formatRate(summary?.profitRate)}
          </span>
          <span>매입금액 대비</span>
        </div>
      </article>
    </>
  );
}
