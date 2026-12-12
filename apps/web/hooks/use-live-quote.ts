'use client';
import { useEffect } from 'react';
import { useAtomValue, useSetAtom } from 'jotai';
import { liveQuotesAtom, streamModesAtom, wantQuoteAtom } from '@pass/state';

/** Asks the tab's SSE stream for [key] while the calling part is on screen, and returns its latest live value. */
export function useLiveQuote(key: string | null) {
  const want = useSetAtom(wantQuoteAtom);
  const quotes = useAtomValue(liveQuotesAtom);
  const modes = useAtomValue(streamModesAtom);

  useEffect(() => {
    if (!key) return;
    want({ key, delta: 1 });
    return () => want({ key, delta: -1 });
  }, [key, want]);

  return { quote: key ? quotes[key] : undefined, mode: key ? modes[key] : undefined };
}
