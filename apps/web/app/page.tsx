import type { Metadata } from 'next';
import { SessionGate } from '@/components/auth/session-gate';
import { VirtualView } from '@/components/virtual/virtual-view';

export const metadata: Metadata = { title: 'pass · 가상계좌' };

/** Home is the user's own virtual account (09 14장: the user screen is the virtual account). */
export default function Page() {
  return (
    <SessionGate>
      <VirtualView />
    </SessionGate>
  );
}
