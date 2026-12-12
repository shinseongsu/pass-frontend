'use client';
import { useHoldingSelection } from '@/hooks/use-holding-selection';
import { formatMoney, formatRate, qty, tone } from '@pass/api-client';

/** The selected stock: its price, my profit on it, then the facts the list leaves out (orderable quantity, cost). */
export function HoldingDetailContent() {
  const { holding: item } = useHoldingSelection();
  if (!item) return null;
  const rows = [
    ['보유수량', `${qty(item.quantity)}주`],
    ['주문 가능 수량', `${qty(item.availableQuantity)}주`],
    ['평균단가', formatMoney(item.averagePrice, item.currency)],
    ['매입금액', formatMoney(item.purchaseAmount, item.currency)],
    ['평가금액', formatMoney(item.valuation, item.currency)],
  ];
  return (
    <div className="detail-content" key={item.id}>
      <div>
        <h3 className="detail-name">{item.name}</h3>
        <p className="muted-note">
          {item.symbol} · {item.exchange}
        </p>
      </div>
      <div>
        <p className="detail-price">{formatMoney(item.currentPrice, item.currency)}</p>
        {item.priceChangeRate != null && (
          <p className={`detail-change ${tone(item.priceChangeRate)}`}>
            {formatRate(item.priceChangeRate)}
          </p>
        )}
      </div>
      <dl className="detail-facts">
        <div>
          <dt>평가손익</dt>
          <dd className={tone(item.profit)}>
            {formatMoney(item.profit, item.currency, true)} ({formatRate(item.profitRate)})
          </dd>
        </div>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
