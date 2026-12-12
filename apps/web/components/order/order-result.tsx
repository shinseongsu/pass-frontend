'use client';
import Link from 'next/link';
import { formatMoney, qty, type RiskLimits, type TradeOrder } from '@pass/api-client';
import { useOrderTracking } from '@/hooks/use-order-tracking';
import { limitCodes, orderStatusText, rejectReason } from '@/lib/order-text';

type Props = { order: TradeOrder; name: string; limits: RiskLimits | null; again: () => void };

/** The answer in one or two sentences that follow the real state: waiting → filled, refused or canceled. */
function sentences(order: TradeOrder, name: string): [string, string | null] {
  const currency = order.environment === 'kr-virtual' ? 'KRW' : 'USD';
  const buy = order.side === 'BUY';
  const did = buy ? '샀어요' : '팔았어요';
  const total = qty(order.quantity);
  const filled = qty(order.filledQuantity);
  switch (order.status) {
    case 'CREATED':
    case 'SENDING':
      return ['주문을 보내고 있어요', null];
    case 'ACCEPTED':
      return ['주문을 받았어요', order.price
        ? `${formatMoney(order.price, currency)} ${buy ? '이하로 팔려는' : '이상으로 사려는'} 사람이 나오면 바로 ${buy ? '사요' : '팔아요'}`
        : '곧 체결돼요'];
    case 'PARTIALLY_FILLED':
      return [`${total}주 중 ${filled}주를 ${did}`, `남은 ${qty(String(Number(order.quantity) - Number(order.filledQuantity)))}주는 기다리는 중이에요`];
    case 'FILLED':
      return [`${name} ${filled}주를 ${did}`, `${formatMoney(order.avgFillPrice, currency)}에 체결됐어요`];
    case 'CANCELED':
      return ['주문이 취소됐어요', Number(order.filledQuantity) > 0 ? `${filled}주는 체결됐어요` : null];
    case 'REJECTED':
      return ['주문하지 못했어요', rejectReason(order.rejectCode ?? '')];
    case 'UNKNOWN':
      return ['주문 결과를 확인하고 있어요', '같은 주문이 두 번 나가지 않게 막아 두었어요'];
  }
}

/** A7: the limit is named only here, after a refusal because of it. */
function limitLine(order: TradeOrder, limits: RiskLimits | null) {
  if (!limits || !order.rejectCode || !limitCodes.has(order.rejectCode)) return null;
  const l = limits.limits;
  return `한 번에 ${formatMoney(l.maxOrderAmountKrw, 'KRW')}·${l.maxOrderQty}주, 하루 ${l.maxDailyOrderCount}번·매수 ${formatMoney(l.maxDailyBuyAmountKrw, 'KRW')}까지 주문할 수 있어요`;
}

export function OrderResult({ order: sent, name, limits, again }: Props) {
  const order = useOrderTracking(sent) ?? sent;
  const [title, body] = sentences(order, name);
  const refused = order.status === 'REJECTED';
  const limit = limitLine(order, limits);
  return (
    <div className="order-step" role="status" aria-label="주문 결과">
      <span className={`order-status ${refused ? 'refused' : ''}`}>{orderStatusText[order.status]}</span>
      <h3 className="order-question">{title}</h3>
      {body && <p className="order-explain">{body}</p>}
      {limit && <p className="order-line">{limit}</p>}
      {order.replayed && <p className="order-line">이미 받은 주문이에요 · 같은 주문을 또 만들지 않았어요</p>}
      <button type="button" className="order-primary" onClick={again}>
        {refused ? '다시 주문하기' : '새 주문'}
      </button>
      <Link href="/orders" className="order-secondary">
        주문 내역 보기
      </Link>
    </div>
  );
}
