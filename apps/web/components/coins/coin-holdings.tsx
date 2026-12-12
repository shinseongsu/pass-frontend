import { ListRow, SymbolMark } from '@pass/ds-web';
import {
  coinUnit,
  formatCoin,
  formatCoinPrice,
  formatRate,
  formatWon,
  tone,
  type VirtualBalance,
  type VirtualOrder,
} from '@pass/api-client';
import { CancelButton } from '@/components/virtual/cancel-button';
import { openStatuses, orderStatusText, rejectReason } from '@/lib/order-text';

const toneOf = (profit: string | null) => {
  const t = tone(profit == null ? null : String(Math.trunc(Number(profit))));
  return t === 'positive' ? ('up' as const) : t === 'negative' ? ('down' as const) : null;
};

/** Coins I hold: quantity in the coin's unit, won cut below one won. A price only for me says so (D-1). */
export function CoinHoldings({
  balance,
  onPick,
}: {
  balance: VirtualBalance | null;
  onPick: (symbol: string) => void;
}) {
  const holdings = balance?.holdings ?? [];
  return (
    <section className="panel" aria-label="보유 코인">
      <h2 className="section-title">보유 코인</h2>
      {holdings.length === 0 ? (
        <p className="muted-note">아직 가진 코인이 없어요</p>
      ) : (
        <>
          {holdings.some((h) => h.priceStatus === 'OWNER_ONLY') && (
            <p className="muted-note">
              현재가는 내 계좌에만 보여요 · 코인을 누르면 현재가를 볼 수 있어요
            </p>
          )}
          <ul className="row-list">
            {holdings.map((holding) => (
              <li key={holding.symbol}>
                <ListRow
                  as="button"
                  type="button"
                  onClick={() => onPick(holding.symbol)}
                  leading={<SymbolMark name={coinUnit(holding.symbol)} symbol={holding.symbol} />}
                  title={holding.symbol}
                  subtitle={`${formatCoin(holding.quantity, holding.symbol)} · 평균 ${formatCoinPrice(holding.averagePrice)}`}
                  value={
                    holding.priceStatus === 'NO_QUOTE' ? '시세 없음' : formatWon(holding.valuation)
                  }
                  valueSub={`${formatWon(holding.profit, true)} (${formatRate(holding.profitRate)})`}
                  tone={toneOf(holding.profit)}
                />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

const what = (order: VirtualOrder) =>
  order.orderAmount && Number(order.quantity) === 0
    ? `${formatWon(order.orderAmount)}어치`
    : formatCoin(order.quantity, order.symbol);

/** Recent coin orders. There is no change of an order (C-14): cancel it and order again. Coin orders wait until canceled (C-3). */
export function CoinOrders({ orders }: { orders: VirtualOrder[] }) {
  if (orders.length === 0) return null;
  return (
    <section className="panel" aria-label="최근 주문">
      <h2 className="section-title">최근 주문</h2>
      <ul className="row-list">
        {orders.slice(0, 10).map((order) => (
          <li key={order.orderId} className="order-row">
            <span className="list-row-main">
              <strong>
                {order.symbol} {order.side === 'BUY' ? '매수' : '매도'} ·{' '}
                {order.orderType === 'LIMIT' ? formatCoinPrice(order.limitPrice) : '시장가'}
              </strong>
              <span>
                {what(order)} · {orderStatusText[order.status] ?? order.status}
                {order.averageFillPrice && ` · ${formatCoinPrice(order.averageFillPrice)}에 체결`}
              </span>
              {order.rejectCode && <span>{rejectReason(order.rejectCode)}</span>}
            </span>
            {openStatuses.has(order.status) && <CancelButton orderId={order.orderId} />}
          </li>
        ))}
      </ul>
      <p className="muted-note">주문 정정은 없어요 · 바꾸려면 취소하고 다시 주문해 주세요</p>
    </section>
  );
}
