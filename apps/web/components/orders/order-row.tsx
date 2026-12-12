import Link from 'next/link';
import { Check, Clock3, X } from 'lucide-react';
import { Badge, ListRow } from '@pass/ds-web';
import { formatMoney, qty, time, type VirtualOrder } from '@pass/api-client';
import { CancelButton } from '@/components/virtual/cancel-button';
import { orderStatusText, rejectReason } from '@/lib/order-text';

/** The state as a round icon: waiting (clock), filled (check), refused or canceled (x). Words sit beside it. */
function StatusTile({ status }: { status: VirtualOrder['status'] }) {
  if (status === 'FILLED') return <span className="icon-tile done" aria-hidden="true"><Check /></span>;
  if (status === 'REJECTED' || status === 'CANCELED')
    return <span className={`icon-tile ${status === 'REJECTED' ? 'warn' : 'done'}`} aria-hidden="true"><X /></span>;
  return <span className="icon-tile" aria-hidden="true"><Clock3 /></span>;
}

/** One order: what, how, the state in words, why when refused, and cancel while it waits. */
export function OrderRow({ order, currency }: { order: VirtualOrder; currency: string }) {
  const buy = order.side === 'BUY';
  const how = order.orderType === 'LIMIT' ? `지정가 ${formatMoney(order.limitPrice, currency)}` : '시장가';
  const filled = Number(order.filledQuantity);
  const fill =
    order.status === 'PARTIALLY_FILLED'
      ? ` 중 ${qty(order.filledQuantity)}주 체결`
      : filled > 0 && order.averageFillPrice
        ? ` · ${formatMoney(order.averageFillPrice, currency)}에 체결`
        : '';
  const waiting = order.status === 'ACCEPTED' || order.status === 'PARTIALLY_FILLED';
  const path = `/instruments/${encodeURIComponent(order.exchange)}/${encodeURIComponent(order.symbol)}`;
  return (
    <li className="order-item">
      <ListRow
        leading={<StatusTile status={order.status} />}
        title={
          <>
            <Badge variant={buy ? 'buy' : 'sell'}>{buy ? '매수' : '매도'}</Badge>{' '}
            <Link href={path} className="order-symbol">{order.symbol}</Link>
          </>
        }
        subtitle={
          <>
            {how} · {qty(order.quantity)}주{fill}
            {order.status === 'REJECTED' && <span className="row-note order-why">{rejectReason(order.rejectCode ?? '')}</span>}
          </>
        }
        value={<span className={`order-status ${order.status === 'REJECTED' ? 'refused' : ''}`}>{orderStatusText[order.status]}</span>}
        valueSub={time(order.acceptedAt)}
        trailing={waiting ? <CancelButton orderId={order.orderId} /> : undefined}
      />
    </li>
  );
}
