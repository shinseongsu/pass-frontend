'use client';
import { useEffect, useRef } from 'react';
import { useAtomValue, useSetAtom } from 'jotai';
import {
  marketStreamPath,
  putStreamSymbols,
  refreshLogin,
  type StreamFreshness,
  type StreamQuote,
  type StreamReady,
} from '@pass/api-client';
import {
  applyFreshnessAtom,
  applyQuoteAtom,
  streamModesAtom,
  streamStatusAtom,
  wantedQuotesAtom,
} from '@pass/state';

const REOPEN_MS = 3_000;

/**
 * One SSE connection for this tab (04-시세.md 6.5). Open only while some part of the screen wants a quote.
 * The browser resumes with Last-Event-ID by itself; when the server forgot the stream (`resync`) or the symbol
 * list changed, the whole list is sent again. SharedWorker (one connection for all tabs) is not built yet.
 */
export function useMarketStream() {
  const wanted = useAtomValue(wantedQuotesAtom);
  const applyQuote = useSetAtom(applyQuoteAtom);
  const applyFreshness = useSetAtom(applyFreshnessAtom);
  const setModes = useSetAtom(streamModesAtom);
  const setStatus = useSetAtom(streamStatusAtom);
  const keys = Object.keys(wanted).sort().join(',');
  const keysRef = useRef(keys);
  const streamRef = useRef<string | null>(null);
  const active = keys.length > 0;

  const sendKeys = useRef(async () => {
    const streamId = streamRef.current;
    if (!streamId) return;
    const list = keysRef.current ? keysRef.current.split(',') : [];
    const result = await putStreamSymbols(streamId, list);
    if (result.ok) {
      setModes(Object.fromEntries(result.data.symbols.map((s) => [`${s.market}:${s.symbol}`, s.mode])));
    } else if (result.status === 404) {
      // The server no longer knows this stream: the next `ready` brings a new one.
      streamRef.current = null;
    }
  });

  useEffect(() => {
    keysRef.current = keys;
    if (active) void sendKeys.current();
  }, [keys, active]);

  useEffect(() => {
    if (!active) {
      setStatus('idle');
      return;
    }
    let source: EventSource | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let stopped = false;
    const open = () => {
      setStatus('connecting');
      source = new EventSource(marketStreamPath, { withCredentials: true });
      source.addEventListener('ready', (event) => {
        const ready = JSON.parse((event as MessageEvent).data) as StreamReady;
        const changed = streamRef.current !== ready.streamId;
        streamRef.current = ready.streamId;
        setStatus('open');
        if (ready.resync || changed) void sendKeys.current();
      });
      source.addEventListener('quote', (event) => {
        applyQuote(JSON.parse((event as MessageEvent).data) as StreamQuote);
      });
      source.addEventListener('freshness', (event) => {
        const change = JSON.parse((event as MessageEvent).data) as StreamFreshness;
        applyFreshness({ key: change.key, state: change.state });
      });
      // The gateway re-checks the login every minute and ends the stream after logout or expiry (02 6.1.4).
      source.addEventListener('auth-expired', () => {
        source?.close();
        setStatus('retrying');
        void refreshLogin().finally(() => {
          if (!stopped) timer = setTimeout(open, REOPEN_MS);
        });
      });
      source.onerror = () => {
        setStatus('retrying');
        if (source?.readyState !== EventSource.CLOSED || stopped) return;
        // Refused outright (often an expired login): refresh once, then open again.
        void refreshLogin().finally(() => {
          if (!stopped) timer = setTimeout(open, REOPEN_MS);
        });
      };
    };
    open();
    return () => {
      stopped = true;
      clearTimeout(timer);
      source?.close();
      streamRef.current = null;
    };
  }, [active, applyQuote, applyFreshness, setStatus]);
}
