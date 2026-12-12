'use client';
import { useEffect, useState } from 'react';
import { fetchQuote, quoteKey, type ApiError, type MarketQuote, type QuoteState } from '@pass/api-client';
import { useLiveQuote } from './use-live-quote';

const REFRESH_MS = 5_000;

export type StockQuote = {
  price: string;
  currency: string;
  change: string | null;
  changeRate: string | null;
  state: QuoteState;
  /** When the shown price was made (trade time from the stream, read time from REST). */
  at: string | null;
  rest: MarketQuote | null;
};

/**
 * One instrument's price: the tab's SSE stream when it has sent one, otherwise the REST answer read again every few
 * seconds. A failed refresh keeps the last price and reports the error beside it.
 */
export function useStockQuote(market: 'DOMESTIC' | 'OVERSEAS' | null, exchange: string, symbol: string) {
  const live = useLiveQuote(market ? quoteKey(market, exchange, symbol) : null);
  const [rest, setRest] = useState<{ quote: MarketQuote | null; error: ApiError | null }>({ quote: null, error: null });
  const streaming = live.quote !== undefined;

  useEffect(() => {
    if (!market) return;
    const controller = new AbortController();
    const load = () =>
      void fetchQuote(market, exchange, symbol, { signal: controller.signal }).then((result) => {
        if (controller.signal.aborted) return;
        setRest((old) => ({ quote: result.ok ? result.data : old.quote, error: result.ok ? null : result.error }));
      });
    load();
    const timer = streaming ? undefined : setInterval(load, REFRESH_MS);
    return () => {
      clearInterval(timer);
      controller.abort();
    };
  }, [market, exchange, symbol, streaming]);

  const source = live.quote ?? rest.quote;
  const quote: StockQuote | null = source
    ? {
        price: source.price,
        currency: source.currency,
        change: source.change,
        changeRate: source.changeRate,
        // A stored value can be STALE or CLOSED even in a snapshot or a cached answer: never call it live then (R-5).
        state: live.quote?.state ?? rest.quote?.state ?? 'LIVE',
        at: live.quote?.tradedAt ?? rest.quote?.fetchedAt ?? null,
        rest: rest.quote,
      }
    : null;
  return { quote, error: rest.error };
}
