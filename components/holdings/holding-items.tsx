'use client';
import type { Holding } from '@/lib/account';
import { formatMoney, formatRate, tone, qty } from '@/lib/format';
import { useHoldingSelection } from '@/hooks/use-holding-selection';
import { HoldingSymbol } from './symbol';
export function HoldingRow({ item }: { item: Holding }) {
  const { holding, selectHolding } = useHoldingSelection();
  return (
    <tr data-selected={holding?.id === item.id} onClick={() => selectHolding(item.id)}>
      <td>
        <button
          className="stock-title stock-select"
          aria-label={`${item.name} 상세보기`}
          aria-pressed={holding?.id === item.id}
          onClick={() => selectHolding(item.id)}
        >
          <HoldingSymbol item={item} />
          <div>
            <strong>{item.name}</strong>
            <span>
              {item.symbol} · {item.exchange}
            </span>
          </div>
        </button>
      </td>
      <td>
        {qty(item.quantity)}
        <span className="cell-caption">가능 {qty(item.availableQuantity)}주</span>
      </td>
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
      <td className={tone(item.profit)}>{formatMoney(item.profit, item.currency, true)}</td>
      <td>
        <span className={`table-rate ${tone(item.profitRate)}`}>{formatRate(item.profitRate)}</span>
      </td>
    </tr>
  );
}
export function HoldingMobile({ item }: { item: Holding }) {
  const { selectHolding } = useHoldingSelection();
  return (
    <article className="mobile-stock">
      <div className="mobile-stock-heading">
        <button
          className="stock-title stock-select"
          aria-label={`${item.name} 상세보기`}
          onClick={() => selectHolding(item.id)}
        >
          <HoldingSymbol item={item} />
          <div>
            <strong>{item.name}</strong>
            <span>
              {item.symbol} · {qty(item.quantity)}주
            </span>
          </div>
        </button>
        <div className="mobile-stock-value">
          <strong>{formatMoney(item.valuation, item.currency)}</strong>
          <span className={tone(item.profitRate)}>{formatRate(item.profitRate)}</span>
        </div>
      </div>
      <dl>
        <div>
          <dt>매입평균가</dt>
          <dd>{formatMoney(item.averagePrice, item.currency)}</dd>
        </div>
        <div>
          <dt>현재가</dt>
          <dd>{formatMoney(item.currentPrice, item.currency)}</dd>
        </div>
        <div>
          <dt>평가손익</dt>
          <dd className={tone(item.profit)}>{formatMoney(item.profit, item.currency, true)}</dd>
        </div>
        <div>
          <dt>주문가능</dt>
          <dd>{qty(item.availableQuantity)}주</dd>
        </div>
      </dl>
    </article>
  );
}
