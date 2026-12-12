'use client';
import { useEffect, useState } from 'react';
import { fetchVirtualDaily, type DailyClose } from '@pass/api-client';

const iso = (date: Date) => date.toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' });

/**
 * The account's daily closes (03 9.3), oldest first. Without [days] the server's default range; with it, that many days
 * back from today (at most 366). Closes come once a day, so they are read when the account or the range changes.
 */
export function useVirtualDaily(accountId: string | null, days?: number) {
  const [state, setState] = useState<{ key: string; closes: DailyClose[]; failed: boolean }>({ key: '', closes: [], failed: false });
  const key = `${accountId ?? ''}:${days ?? ''}`;
  const [version, setVersion] = useState(0);
  useEffect(() => {
    if (!accountId) return;
    const controller = new AbortController();
    const range = days ? { from: iso(new Date(Date.now() - Math.min(days, 366) * 86_400_000)), to: iso(new Date()) } : {};
    void fetchVirtualDaily(accountId, { signal: controller.signal, ...range }).then((result) => {
      if (controller.signal.aborted) return;
      setState({ key, closes: result.ok ? result.data.closes : [], failed: !result.ok });
    });
    return () => controller.abort();
  }, [accountId, days, key, version]);
  const shown = state.key === key ? state : { closes: [], failed: false };
  return { ...shown, loaded: state.key === key, retry: () => setVersion((n) => n + 1) };
}
