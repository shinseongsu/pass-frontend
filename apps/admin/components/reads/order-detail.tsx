'use client';
import { useCallback } from 'react';
import Link from 'next/link';
import { useAtomValue } from 'jotai';
import { fetchAdminOrder, formatMoney, qty, type AdminOrderDetail } from '@pass/api-client';
import { readReasonAtom } from '@/lib/read-reason';
import { orderStatus, side } from '@/lib/read-labels';
import { useRead } from '@/lib/use-read';
import { LoadState, short, when } from '../loaded';
import * as panel from '@/styles/panel.css';
import * as styles from '@/styles/reads.css';

/** 주문 상세 (02 6.3.1): the order, why it was refused, where it came from, every state change and every fill. */
export function OrderDetail({ orderId, userId }: { orderId: string; userId?: string }) {
  const reason = useAtomValue(readReasonAtom);
  const load = useCallback((signal: AbortSignal) => fetchAdminOrder(orderId, reason, userId, { signal }), [orderId, reason, userId]);
  const state = useRead(load);
  return (
    <section className={panel.card} aria-label="주문 상세">
      {state.status === 'idle' ? null : <LoadState state={state}>{(detail) => <Body detail={detail} />}</LoadState>}
    </section>
  );
}

function Body({ detail }: { detail: AdminOrderDetail }) {
  const { row, events, fills } = detail;
  const order = row.order;
  const money = (value: string | null) => (value ? formatMoney(value, row.currency) : '—');
  return (
    <>
      <div className={styles.head}>
        <h2 className={panel.cardTitle}>
          {order.symbol} {side[order.side] ?? order.side} · {orderStatus[order.status] ?? order.status}
        </h2>
        <span className={`${panel.meta} ${panel.mono}`}>{order.orderId}</span>
      </div>
      <dl className={panel.facts}>
        <dt className={panel.term}>회원 · 계좌</dt>
        <dd className={`${panel.detail} ${panel.mono}`}>
          <Link className={styles.link} href={`/members?id=${row.userId}`}>
            …{short(row.userId)}
          </Link>{' '}
          · …{short(order.accountId)} · {order.environment}
        </dd>
        <dt className={panel.term}>주문</dt>
        <dd className={panel.detail}>
          {order.orderType === 'MARKET' ? '시장가' : `지정가 ${money(order.price)}`} · {qty(order.quantity)}
          {order.amount ? ` · ${money(order.amount)}어치` : ''}
        </dd>
        <dt className={panel.term}>체결</dt>
        <dd className={panel.detail}>
          {qty(order.filledQuantity)} · 평균 {money(order.avgFillPrice)}
        </dd>
        <dt className={panel.term}>출처</dt>
        <dd className={panel.detail}>
          {row.strategyId ? (
            <Link className={styles.link} href={`/strategies?user=${row.userId}`}>
              전략 {row.strategyId}
            </Link>
          ) : (
            '직접 주문'
          )}
        </dd>
        {(order.rejectCode || order.message) && (
          <>
            <dt className={panel.term}>거절 · 안내</dt>
            <dd className={panel.detail}>
              {order.message ?? '—'}
              {order.rejectCode ? <span className={panel.mono}> ({order.rejectKind} · {order.rejectCode})</span> : null}
            </dd>
          </>
        )}
      </dl>
      <h3 className={panel.cardTitle}>상태 변화</h3>
      <table className={panel.table}>
        <tbody>
          {events.map((event) => (
            <tr key={event.version}>
              <td className={panel.td}>{when(event.at)}</td>
              <td className={panel.td}>
                {event.from ? `${orderStatus[event.from] ?? event.from} → ` : ''}
                {orderStatus[event.to] ?? event.to}
              </td>
              <td className={`${panel.td} ${panel.mono}`}>
                {event.cause}
                {event.rejectCode ? ` · ${event.rejectCode}` : ''}
                {event.attention ? ` · ${event.attention}` : ''}
              </td>
              <td className={`${panel.td} ${panel.mono}`}>{event.traceId ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3 className={panel.cardTitle}>체결</h3>
      {fills.length === 0 ? (
        <p className={panel.empty}>체결이 없어요</p>
      ) : (
        <table className={panel.table}>
          <tbody>
            {fills.map((fill) => (
              <tr key={fill.executionNo}>
                <td className={panel.td}>{when(fill.executedAt)}</td>
                <td className={panel.num}>{qty(fill.quantity)}</td>
                <td className={panel.num}>{money(fill.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
