import type { Metadata } from 'next';
import { SessionGate } from '@/components/auth/session-gate';
import { OrdersView } from '@/components/orders/orders-view';

export const metadata: Metadata = { title: 'pass · 주문 내역' };

/** 내 주문 어떻게 됐어요? Waiting and past orders, cancel, and the in-app notifications (C7). */
export default function Page() {
  return (
    <SessionGate>
      <OrdersView />
    </SessionGate>
  );
}
