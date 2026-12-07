'use client';
import { useDashboard } from '@/hooks/use-dashboard';
import { ValuationCard } from './valuation-card';
import { ProfitCard } from './profit-card';
import { PurchaseCard } from './purchase-card';
import { CashCard } from './cash-card';
export function SummaryGrid() {
  const { busy, state, data } = useDashboard();
  if (state.error && !data) return null;
  return (
    <>
      <section className="summary-grid" aria-label="계좌 요약" aria-busy={busy}>
        <ValuationCard />
        <ProfitCard />
        <PurchaseCard />
        <CashCard />
      </section>
    </>
  );
}
