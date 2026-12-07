'use client';
import { useDashboard } from '@/hooks/use-dashboard';
import { useHoldingSelection } from '@/hooks/use-holding-selection';

export function HoldingAllocation() {
  const { holdings, data } = useDashboard();
  const { holding, selectHolding } = useHoldingSelection();
  const entries = holdings
    .filter((item) => item.valuation != null && Number(item.valuation) > 0)
    .sort((a, b) => Number(b.valuation) - Number(a.valuation));
  const total = entries.reduce((sum, item) => sum + Number(item.valuation), 0);
  return (
    <section className="allocation-card" aria-label="보유 종목 평가비중">
      <h2>
        보유 종목 구성 <span>{data ? `${holdings.length}종목` : '조회 전'}</span>
      </h2>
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
      <p>
        {entries.length
          ? '평가금액이 확인된 종목 기준'
          : '조회 후 종목별 평가비중을 확인할 수 있습니다.'}
      </p>
    </section>
  );
}
