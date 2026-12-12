'use client';
import { useEffect, useState } from 'react';
import { fetchCoinQuote, fetchCryptoPairs, type ApiError, type CoinQuote, type CryptoPair } from '@pass/api-client';

/** `hidden`: Upbit data may not be shown to this user (업비트 약관 제5조, C-13); the screen orders by code then. */
export type Shown<T> = { value: T | null; hidden: boolean; error: ApiError | null };

const hiddenCodes = new Set(['NO_SHAREABLE_SOURCE']);

/** Upbit KRW pairs, read once. */
export function useCoinPairs(): Shown<CryptoPair[]> {
  const [state, setState] = useState<Shown<CryptoPair[]>>({ value: null, hidden: false, error: null });
  useEffect(() => {
    const controller = new AbortController();
    void fetchCryptoPairs({ signal: controller.signal }).then((result) => {
      if (controller.signal.aborted) return;
      if (result.ok) setState({ value: result.data.pairs, hidden: false, error: null });
      else setState({ value: null, hidden: hiddenCodes.has(result.error.code), error: result.error });
    });
    return () => controller.abort();
  }, []);
  return state;
}

const EVERY_MS = 3000;

/** The coin's current price every 3 seconds (the server keeps it fresh from Upbit's live feed). */
export function useCoinQuote(symbol: string): Shown<CoinQuote> {
  const [state, setState] = useState<Shown<CoinQuote> & { symbol: string }>({ symbol, value: null, hidden: false, error: null });
  useEffect(() => {
    const controller = new AbortController();
    const read = () =>
      void fetchCoinQuote(symbol, { signal: controller.signal }).then((result) => {
        if (controller.signal.aborted) return;
        if (result.ok) setState({ symbol, value: result.data, hidden: false, error: null });
        else setState({ symbol, value: null, hidden: hiddenCodes.has(result.error.code), error: result.error });
      });
    read();
    const timer = setInterval(read, EVERY_MS);
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, [symbol]);
  return state.symbol === symbol ? state : { value: null, hidden: false, error: null };
}
