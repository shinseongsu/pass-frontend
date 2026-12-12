import { atom } from 'jotai';
import type { QuoteState, StreamQuote } from '@pass/api-client';

/** Live quotes from the dashboard SSE stream, by key (`DOMESTIC:005930`, `OVERSEAS:NAS.AAPL`). */
export const liveQuotesAtom = atom<Record<string, StreamQuote>>({});

/** How many on-screen parts want each key. The stream subscribes to keys with a count above zero. */
export const wantedQuotesAtom = atom<Record<string, number>>({});

/** REALTIME, POLLING, REJECTED or PENDING per key, as the server answered the last symbol list. */
export const streamModesAtom = atom<Record<string, string>>({});

export type StreamStatus = 'idle' | 'connecting' | 'open' | 'retrying';
export const streamStatusAtom = atom<StreamStatus>('idle');

/** `+1` when a part starts showing a key, `-1` when it stops. */
export const wantQuoteAtom = atom(null, (get, set, change: { key: string; delta: 1 | -1 }) => {
  const current = { ...get(wantedQuotesAtom) };
  const next = (current[change.key] ?? 0) + change.delta;
  if (next > 0) current[change.key] = next;
  else delete current[change.key];
  set(wantedQuotesAtom, current);
});

export const applyQuoteAtom = atom(null, (get, set, quote: StreamQuote) => {
  set(liveQuotesAtom, { ...get(liveQuotesAtom), [quote.key]: quote });
});

/** A freshness event changes only the state of a quote already shown. */
export const applyFreshnessAtom = atom(null, (get, set, change: { key: string; state: QuoteState }) => {
  const quote = get(liveQuotesAtom)[change.key];
  if (quote) set(liveQuotesAtom, { ...get(liveQuotesAtom), [change.key]: { ...quote, state: change.state } });
});
