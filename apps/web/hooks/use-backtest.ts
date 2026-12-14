'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchBacktest, startBacktest, type ApiError, type Backtest, type NewBacktest } from '@pass/api-client';

const POLL_MS = 1000;
const GIVE_UP_MS = 90_000;

/**
 * One backtest at a time (07 A15): starts it, then reads it every second until the server says DONE or FAILED.
 * Leaving the screen stops the reading; the run itself goes on in the server.
 */
export function useBacktest() {
  const [backtest, setBacktest] = useState<Backtest | null>(null);
  const [error, setError] = useState<ApiError | null>(null);
  const [running, setRunning] = useState(false);
  const controller = useRef<AbortController | null>(null);

  useEffect(() => () => controller.current?.abort(), []);

  const start = useCallback(async (body: NewBacktest) => {
    controller.current?.abort();
    const own = new AbortController();
    controller.current = own;
    setRunning(true);
    setError(null);
    setBacktest(null);
    const started = await startBacktest(body, { signal: own.signal });
    if (!started.ok) {
      setError(started.error);
      setRunning(false);
      return;
    }
    let current = started.data;
    const deadline = Date.now() + GIVE_UP_MS;
    while (!own.signal.aborted && (current.status === 'QUEUED' || current.status === 'RUNNING') && Date.now() < deadline) {
      await new Promise((resolve) => window.setTimeout(resolve, POLL_MS));
      const next = await fetchBacktest(current.id, { signal: own.signal });
      if (next.ok) current = next.data;
    }
    if (own.signal.aborted) return;
    setBacktest(current);
    setRunning(false);
  }, []);

  return { backtest, error, running, start };
}
