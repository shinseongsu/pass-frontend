'use client';
import { useEffect, useState } from 'react';
import { fetchCalendar, fetchMarketNow } from '@pass/api-client';
import { fromCalendar, fromNow, marketLine, type MarketTime } from '@/lib/market-time';

const TICK_MS = 30_000;
const iso = (date: Date) => date.toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' });

/**
 * A8 장 시간 한 줄 for one market. Reads MarketNow (close, next open, closing auction); when that path is missing it
 * works the close and next open out of the calendar. The line is worked out again every 30 seconds.
 */
export function useMarketTime(market: 'DOMESTIC' | 'OVERSEAS' | null) {
  const [time, setTime] = useState<MarketTime | null>(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!market) return;
    const id = market === 'DOMESTIC' ? 'DOMESTIC' : 'US';
    const controller = new AbortController();
    const signal = controller.signal;
    void fetchMarketNow(id, { signal }).then(async (answer) => {
      if (signal.aborted) return;
      if (answer.ok && answer.data.closesAt !== undefined) return setTime(fromNow(answer.data));
      const today = new Date();
      const to = new Date(today.getTime() + 10 * 86_400_000);
      const days = await fetchCalendar(id, iso(new Date(today.getTime() - 86_400_000)), iso(to), { signal });
      if (!signal.aborted) setTime(days.ok ? fromCalendar(days.data) : null);
    });
    const timer = setInterval(() => setNow(new Date()), TICK_MS);
    return () => {
      clearInterval(timer);
      controller.abort();
    };
  }, [market]);

  return { time, line: time ? marketLine(time, now) : null };
}
