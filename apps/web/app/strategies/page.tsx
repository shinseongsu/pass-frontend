import type { Metadata } from 'next';
import { SessionGate } from '@/components/auth/session-gate';
import { StrategiesView } from '@/components/strategies/strategies-view';

export const metadata: Metadata = { title: 'pass · 자동 주문' };

/** 자동 주문 (07 A, 11단계): price conditions, regular buys and rules that order into my own virtual accounts. */
export default function Page() {
  return (
    <SessionGate>
      <StrategiesView />
    </SessionGate>
  );
}
