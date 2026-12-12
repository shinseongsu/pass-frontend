import type { Metadata } from 'next';
import { SessionGate } from '@/components/auth/session-gate';
import { StockView } from '@/components/stock/stock-view';

export const metadata: Metadata = { title: 'pass · 종목' };

/** One instrument: its price, what I hold, and the order (3 steps). `/instruments/KRX/005930`. */
export default async function Page({ params }: { params: Promise<{ exchange: string; symbol: string }> }) {
  const { exchange, symbol } = await params;
  return (
    <SessionGate>
      <StockView exchange={decodeURIComponent(exchange).toUpperCase()} symbol={decodeURIComponent(symbol).toUpperCase()} />
    </SessionGate>
  );
}
