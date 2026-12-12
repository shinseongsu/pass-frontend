import type { Metadata } from 'next';
import { SessionGate } from '@/components/auth/session-gate';
import { ReturnsView } from '@/components/returns/returns-view';

export const metadata: Metadata = { title: 'pass · 수익 기록' };

/** A3: the history behind the home numbers, a graph of total assets and the daily closes. */
export default function Page() {
  return (
    <SessionGate>
      <ReturnsView />
    </SessionGate>
  );
}
