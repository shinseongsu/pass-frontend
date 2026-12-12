import type { Metadata } from 'next';
import Dashboard from '@/components/dashboard';
import { SessionGate } from '@/components/auth/session-gate';

export const metadata: Metadata = { title: 'pass · 증권사 계좌' };

/** The owner's securities-company (KIS) balance. Moves to the admin app in stage 12 (03·09 문서). */
export default function Page() {
  return (
    <SessionGate>
      <Dashboard />
    </SessionGate>
  );
}
