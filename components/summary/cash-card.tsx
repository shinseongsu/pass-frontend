'use client';
import { useDashboard } from '@/hooks/use-dashboard';
import { formatMoney } from '@/lib/format';
import { Coins } from 'lucide-react';

export function CashCard() {
  const { selected, data, busy, holdings, summary } = useDashboard();
  return (
    <>
      <article className="summary-card">
        <div className="card-label">
          <span>{selected.market === 'US' ? '보유 종목' : '예수금'}</span>
          <Coins />
        </div>
        {busy && !data ? (
          <div className="skeleton skeleton-value" />
        ) : (
          <div className="card-value">
            {selected.market === 'US' ? (
              data ? (
                <>
                  {new Set(holdings.map((h) => h.symbol)).size}
                  <span className="value-unit">종목</span>
                </>
              ) : (
                '—'
              )
            ) : (
              formatMoney(summary?.cash, selected.currency)
            )}
          </div>
        )}
        <div className="card-foot">
          <span>
            {selected.market === 'US' ? '미국 시장 전체 보유 종목' : '계좌에 보유한 현금'}
          </span>
        </div>
      </article>
    </>
  );
}
