'use client';
import { useEffect, useState } from 'react';
import { fetchMarketHealth, type MarketHealth } from '@pass/api-client';

const CHECK_MS = 60_000;

/**
 * B9: one strip on top of every screen, only while the whole quote feed is down or degraded (broker health). One late
 * instrument is said on its own screen instead. When the health path is missing or fails, nothing is shown.
 */
export function HealthBanner() {
  const [health, setHealth] = useState<MarketHealth | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const read = () =>
      void fetchMarketHealth({ signal: controller.signal }).then((answer) => {
        if (controller.signal.aborted) return;
        setHealth(answer.ok ? answer.data : null);
        // A missing path (404) will not appear by itself: stop asking until the next page load.
        if (answer.ok || answer.status >= 500 || answer.status === 0) timer = setTimeout(read, CHECK_MS);
      });
    read();
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);
  if (!health || health.state === 'OK') return null;
  return (
    <div className="health-banner" role="status">
      {health.state === 'DOWN'
        ? '지금 시세를 받지 못하고 있어요 · 가격이 멈춰 있을 수 있어요'
        : '시세가 늦게 들어오고 있어요 · 가격이 실제보다 늦을 수 있어요'}
    </div>
  );
}
