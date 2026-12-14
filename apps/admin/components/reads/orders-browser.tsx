'use client';
import { useCallback, useState } from 'react';
import Link from 'next/link';
import { useAtomValue } from 'jotai';
import { formatMoney, qty, searchOrders, type AdminOrderRow, type OrderLookup } from '@pass/api-client';
import { readReasonAtom } from '@/lib/read-reason';
import { orderStatus, side } from '@/lib/read-labels';
import { short, when } from '../loaded';
import { OrderDetail } from './order-detail';
import { OrderFilters } from './order-filters';
import { Pages } from './pages';
import { NeedReason } from './reason-bar';
import * as panel from '@/styles/panel.css';
import * as styles from '@/styles/reads.css';

/**
 * 주문 조회 (02 6.3.1): every order by member, account, symbol, state and dates, newest first, 50 per page; one order opens
 * below with its events and fills. On a member page [userId] is fixed and passed with the detail (trade checks the owner).
 */
export function OrdersBrowser({ userId }: { userId?: string }) {
  const reason = useAtomValue(readReasonAtom);
  const [lookup, setLookup] = useState<{ value: OrderLookup; round: number } | null>(userId ? { value: { userId }, round: 0 } : null);
  const [open, setOpen] = useState<string | null>(null);
  const load = useCallback(
    (cursor: string | null, signal: AbortSignal) => searchOrders(reason, { ...lookup!.value, cursor }, { signal }),
    [lookup, reason],
  );
  return (
    <>
      <section className={panel.card} aria-label="주문 찾기">
        <OrderFilters
          fixedUser={userId}
          disabled={!reason}
          onSearch={(value) => {
            setOpen(null);
            setLookup((now) => ({ value, round: (now?.round ?? 0) + 1 }));
          }}
        />
        {!reason ? (
          <NeedReason />
        ) : (
          lookup && (
            <div className={panel.scroll}>
              <table className={panel.table}>
                <thead>
                  <tr>
                    <th className={panel.th}>주문 때</th>
                    <th className={panel.th}>종목</th>
                    <th className={panel.th}>주문</th>
                    <th className={panel.th}>상태</th>
                    <th className={panel.th}>{userId ? '출처' : '회원 · 출처'}</th>
                  </tr>
                </thead>
                <Pages
                  key={`${lookup.round}-${reason}`}
                  load={load}
                  columns={5}
                  count={(data) => data.orders.length}
                  empty="이 조건의 주문이 없어요"
                  rows={(data) =>
                    data.orders.map((row) => (
                      <Row key={row.order.orderId} row={row} open={open} onOpen={setOpen} member={!userId} />
                    ))
                  }
                />
              </table>
            </div>
          )
        )}
      </section>
      {reason && open && <OrderDetail key={open} orderId={open} userId={userId} />}
    </>
  );
}

type RowProps = { row: AdminOrderRow; open: string | null; onOpen: (id: string) => void; member: boolean };

function Row({ row, open, onOpen, member }: RowProps) {
  const order = row.order;
  const price = order.price ? formatMoney(order.price, row.currency) : '시장가';
  // A coin market buy names the money to spend; its quantity is 0 until the fill (19-d C-2).
  const size = order.amount ? `${formatMoney(order.amount, row.currency)}어치` : qty(order.quantity);
  return (
    <tr className={open === order.orderId ? styles.selected : undefined}>
      <td className={panel.td}>
        <button type="button" className={styles.rowButton} onClick={() => onOpen(order.orderId)}>
          {when(order.createdAt)}
        </button>
        <div className={`${panel.meta} ${panel.mono}`}>…{short(order.orderId)}</div>
      </td>
      <td className={panel.td}>{order.symbol}</td>
      <td className={panel.td}>
        {side[order.side] ?? order.side} {size} · {price}
      </td>
      <td className={panel.td}>
        {orderStatus[order.status] ?? order.status}
        {order.rejectCode ? <div className={panel.meta}>{order.rejectCode}</div> : null}
      </td>
      <td className={panel.td}>
        {member && (
          <Link className={`${styles.link} ${panel.mono}`} href={`/members?id=${row.userId}`}>
            …{short(row.userId)}
          </Link>
        )}
        <div className={panel.meta}>{row.strategyId ? `전략 …${short(row.strategyId)}` : '직접 주문'}</div>
      </td>
    </tr>
  );
}
