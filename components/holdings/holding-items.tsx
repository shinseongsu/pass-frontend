'use client';
import type { Holding } from '@/lib/account';
import { formatMoney, formatRate, tone, qty } from '@/lib/format';
export function HoldingRow({ item }: { item: Holding }) {
  return (
    <tr>
      <td>
        <div className="stock-title">
          <div>
            <strong>{item.name}</strong>
            <span>
              {item.symbol} · {item.exchange}
            </span>
          </div>
        </div>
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
  return (
    <article className="mobile-stock">
      <div className="mobile-stock-heading">
        <div className="stock-title">
          <div>
            <strong>{item.name}</strong>
            <span>
              {item.symbol} · {qty(item.quantity)}주
            </span>
          </div>
        </div>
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
