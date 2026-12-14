'use client';
import { fetchUnknownOrders, recheckOrder, type UnknownOrder } from '@pass/api-client';
import { useAdminData } from '@/lib/use-admin-data';
import { ActionForm } from '../action-form';
import { LoadState, short, when } from '../loaded';
import * as styles from '@/styles/panel.css';

const load = (signal: AbortSignal) => fetchUnknownOrders({ signal });
const side = { BUY: '매수', SELL: '매도' } as const;

/**
 * 결과 불명 주문 (05 6-6). trade asks broker-virtual every 5 seconds and closes an order after 5 minutes of "none"; here an
 * operator can ask once more right away. Asking never sends the order again.
 */
export function UnknownOrdersPanel() {
  const { state, reload } = useAdminData(load);
  return (
    <section className={styles.card} aria-label="결과 불명 주문">
      <div className={styles.cardHead}>
        <h2 className={styles.cardTitle}>결과 불명 주문</h2>
        <span className={styles.meta}>다시 묻기는 조회만 해요 · 주문을 다시 보내지 않아요</span>
      </div>
      <LoadState state={state}>
        {(data) =>
          data.orders.length === 0 ? (
            <p className={styles.empty}>결과를 모르는 주문이 없어요</p>
          ) : (
            <div className={styles.stack}>
              {data.orders.map((order) => (
                <Row key={order.orderId} order={order} reload={reload} />
              ))}
            </div>
          )
        }
      </LoadState>
    </section>
  );
}

function Row({ order, reload }: { order: UnknownOrder; reload: () => void }) {
  return (
    <div>
      <dl className={styles.facts}>
        <dt className={styles.term}>주문</dt>
        <dd className={`${styles.detail} ${styles.mono}`}>{order.orderId}</dd>
        <dt className={styles.term}>내용</dt>
        <dd className={styles.detail}>
          {order.symbol} {side[order.side]} {order.quantity} · {order.orderType} · {order.environment}
        </dd>
        <dt className={styles.term}>사용자</dt>
        <dd className={`${styles.detail} ${styles.mono}`}>…{short(order.userId)}</dd>
        <dt className={styles.term}>불명 시작</dt>
        <dd className={styles.detail}>
          {when(order.unknownSince)} · {order.minutes}분째 · 보낸 횟수 {order.sendAttempts}
        </dd>
      </dl>
      <ActionForm label="지금 다시 묻기" run={(reason) => recheckOrder(order.orderId, reason)} onDone={reload} />
    </div>
  );
}
