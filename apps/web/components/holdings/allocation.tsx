'use client';
import { useDashboard } from '@/hooks/use-dashboard';
import { useHoldingSelection } from '@/hooks/use-holding-selection';

/** The five largest holdings by value, as thin bars. Stocks without a value are left out, and the note says so. */
export function HoldingAllocation() {
  const { holdings } = useDashboard();
  const { holding, selectHolding } = useHoldingSelection();
  const entries = holdings
    .filter((item) => item.valuation != null && Number(item.valuation) > 0)
    .sort((a, b) => Number(b.valuation) - Number(a.valuation));
  const total = entries.reduce((sum, item) => sum + Number(item.valuation), 0);
  if (!entries.length) return null;
  return (
    <section className="allocation" aria-label="보유 종목 평가비중">
      <h2 className="section-title">보유 비중</h2>
      {entries.slice(0, 5).map((item) => {
        const share = Number(item.valuation) / total;
        return (
          <button
            key={item.id}
            className="allocation-item"
            aria-label={`${item.name} 평가비중 상세보기`}
            data-selected={holding?.id === item.id}
            onClick={() => selectHolding(item.id)}
          >
            <span>
              {item.name}
              <strong>{(share * 100).toFixed(1)}%</strong>
            </span>
            <span className="allocation-track">
              <i style={{ transform: `scaleX(${share})` }} />
            </span>
          </button>
        );
      })}
      {entries.length < holdings.length && (
        <p className="muted-note">평가금액을 확인한 종목만 계산했습니다.</p>
      )}
    </section>
  );
}
