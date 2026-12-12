import type { Metadata } from 'next';
import { SessionGate } from '@/components/auth/session-gate';
import { CoinView } from '@/components/coins/coin-view';

export const metadata: Metadata = { title: 'pass · 코인' };

/** 코인 가상 매매 (19-d): the coin account, Upbit KRW market prices and orders. */
export default function Page() {
  return (
    <SessionGate>
      <CoinView />
    </SessionGate>
  );
}
