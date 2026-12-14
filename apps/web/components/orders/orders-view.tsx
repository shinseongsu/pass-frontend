'use client';
import { useState } from 'react';
import { useAtom } from 'jotai';
import { Segmented } from '@pass/ds-web';
import { virtualMarketAtom } from '@pass/state';
import { FormAlert } from '@/components/auth/fields';
import { EmptyState } from '@/components/illust/empty-state';
import { AppShell } from '@/components/layout/app-shell';
import { markets } from '@/components/virtual/virtual-view';
import { useVirtualAccount } from '@/hooks/use-virtual-account';
import { openStatuses } from '@/lib/order-text';
import { NotificationList } from './notification-list';
import { OrderRow } from './order-row';
import { RightsList } from './rights-list';

const views = [
  { id: 'all', label: '전체' },
  { id: 'waiting', label: '기다리는 중' },
] as const;

/** 주문 내역: waiting orders first (with cancel), or every recent order, and the notifications beside them. */
export function OrdersView() {
  const [market, setMarket] = useAtom(virtualMarketAtom);
  const [view, setView] = useState<'all' | 'waiting'>('all');
  const onlyWaiting = view === 'waiting';
  const { orders, error, accountId } = useVirtualAccount();
  const shown = onlyWaiting ? orders.filter((o) => openStatuses.has(o.status)) : orders;
  const currency = market === 'DOMESTIC' ? 'KRW' : 'USD';
  return (
    <AppShell>
      <div className="page-head">
        <h1 className="page-title">주문 내역</h1>
        <Segmented label="시장" items={markets} value={market} onChange={setMarket} />
      </div>
      <div className="two-col">
        <div className="col">
          <section className="panel" aria-label="주문 목록">
            <Segmented label="보기" items={views} value={view} onChange={setView} />
            <FormAlert error={error} />
            {shown.length === 0 ? (
              <EmptyState
                art="orders"
                title={onlyWaiting ? '기다리는 주문이 없어요' : '아직 주문이 없어요'}
              />
            ) : (
              <ul className="row-list">
                {shown.map((order) => (
                  <OrderRow key={order.orderId} order={order} currency={currency} />
                ))}
              </ul>
            )}
          </section>
          <RightsList accountId={accountId} />
        </div>
        <NotificationList />
      </div>
    </AppShell>
  );
}
