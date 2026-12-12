'use client';
import { formatMoney, formatRate, tone, qty, type Holding } from '@pass/api-client';
import { useHoldingSelection } from '@/hooks/use-holding-selection';

/** A table row. Profit and its rate share one cell, the way they are read together. */
export function HoldingRow({ item }: { item: Holding }) {
  const { holding, selectHolding } = useHoldingSelection();
  return (
    <tr data-selected={holding?.id === item.id} onClick={() => selectHolding(item.id)}>
      <td>
        <button
          className="stock-select"
          aria-label={`${item.name} 상세보기`}
          aria-pressed={holding?.id === item.id}
          onClick={() => selectHolding(item.id)}
        >
          <strong>{item.name}</strong>
          <span>{item.symbol}</span>
        </button>
      </td>
      <td>{qty(item.quantity)}주</td>
      <td>{formatMoney(item.averagePrice, item.currency)}</td>
      <td>
        {formatMoney(item.currentPrice, item.currency)}
        {item.priceChangeRate != null && (
          <span className={`cell-caption ${tone(item.priceChangeRate)}`}>
            {formatRate(item.priceChangeRate)}
          </span>
        )}
      </td>
      <td className="emphasis">{formatMoney(item.valuation, item.currency)}</td>
      <td className={tone(item.profit)}>
        {formatMoney(item.profit, item.currency, true)}
        <span className="cell-caption">{formatRate(item.profitRate)}</span>
      </td>
    </tr>
  );
}

/** A phone row: name and quantity on the left, value and profit on the right. Tapping opens the details. */
export function HoldingMobile({ item }: { item: Holding }) {
  const { selectHolding } = useHoldingSelection();
  return (
    <li>
      <button
        className="mobile-stock"
        aria-label={`${item.name} 상세보기`}
        onClick={() => selectHolding(item.id)}
      >
        <span className="mobile-stock-name">
          <strong>{item.name}</strong>
          <span>{qty(item.quantity)}주</span>
        </span>
        <span className="mobile-stock-value">
          <strong>{formatMoney(item.valuation, item.currency)}</strong>
          <span className={tone(item.profit)}>
            {formatMoney(item.profit, item.currency, true)} ({formatRate(item.profitRate)})
          </span>
        </span>
      </button>
    </li>
  );
}
