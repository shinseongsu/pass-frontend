import type { Metadata } from 'next';
import { SessionGate } from '@/components/auth/session-gate';
import { InstrumentFinder } from '@/components/instruments/instrument-finder';

export const metadata: Metadata = { title: 'pass · 종목 찾기' };

export default function Page() {
  return (
    <SessionGate>
      <InstrumentFinder />
    </SessionGate>
  );
}
