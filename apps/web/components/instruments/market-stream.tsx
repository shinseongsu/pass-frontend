'use client';
import { useMarketStream } from '@/hooks/use-market-stream';

/** Runs the tab's one SSE connection. Renders nothing; mounted once inside a signed-in screen. */
export function MarketStream() {
  useMarketStream();
  return null;
}
