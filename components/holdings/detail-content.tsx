'use client';
import { ArrowDownRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import { useHoldingSelection } from '@/hooks/use-holding-selection';
import { formatMoney, formatRate, qty, tone } from '@/lib/format';
import { HoldingSymbol } from './symbol';

export function HoldingDetailContent() {
  const { holding: item } = useHoldingSelection();
  if (!item)
    return <div className="detail-empty">조회 후 종목을 선택하면 상세 정보를 볼 수 있습니다.</div>;
  const rows = [
    ['보유수량', `${qty(item.quantity)}주`],
    ['주문 가능 수량', `${qty(item.availableQuantity)}주`],
    ['매입평균가', formatMoney(item.averagePrice, item.currency)],
    ['매입금액', formatMoney(item.purchaseAmount, item.currency)],
    ['평가금액', formatMoney(item.valuation, item.currency)],
  ];
  return (
    <div className="detail-content" key={item.id}>
      <div className="detail-stock-title">
        <HoldingSymbol item={item} />
        <div>
          <h3>{item.name}</h3>
          <p>
            {item.symbol} · {item.exchange}
          </p>
        </div>
      </div>
      <div className="detail-price">{formatMoney(item.currentPrice, item.currency)}</div>
      {item.priceChangeRate != null && (
        <p className={`detail-change ${tone(item.priceChangeRate)}`}>
          {Number(item.priceChangeRate) < 0 ? <ArrowDownRight /> : <ArrowUpRight />}
          {formatRate(item.priceChangeRate)} <span>현재가 등락률</span>
        </p>
      )}
      <div className="detail-return">
        <span>내 평가손익</span>
        <strong className={tone(item.profit)}>
          {formatMoney(item.profit, item.currency, true)}
        </strong>
        <span className={tone(item.profitRate)}>{formatRate(item.profitRate)}</span>
      </div>
      <dl className="detail-facts">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="detail-caption">
        <ChevronRight /> 목록에서 다른 종목을 선택해 비교해 보세요.
      </p>
    </div>
  );
}
