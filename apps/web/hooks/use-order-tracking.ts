'use client';
import { useEffect, useState } from 'react';
import { useAtomValue, useSetAtom } from 'jotai';
import { fetchOrder, type TradeOrder } from '@pass/api-client';
import { virtualRefreshAtom } from '@pass/state';
import { openStatuses } from '@/lib/order-text';

const FAST_MS = 2_000;
const SLOW_MS = 10_000;
const FAST_FOR_MS = 30_000;

/**
 * Follows one order until it settles (filled, refused or canceled). Reads `GET /orders/{id}` every 2 seconds for the
 * first half minute, then every 10, and again whenever the account stream says an order changed. UNKNOWN is read the
 * same way: the screen never sends a new order for it. A settled change reloads the balance and lists once.
 */
export function useOrderTracking(order: TradeOrder | null): TradeOrder | null {
  const [latest, setLatest] = useState<TradeOrder | null>(order);
  const accountTick = useAtomValue(virtualRefreshAtom);
  const refresh = useSetAtom(virtualRefreshAtom);
  const shown = latest && order && latest.orderId === order.orderId ? latest : order;
  const id = shown?.orderId ?? null;
  const open = shown ? openStatuses.has(shown.status) : false;

  useEffect(() => {
    if (!id || !open) return;
    const controller = new AbortController();
    const started = Date.now();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const read = () =>
      void fetchOrder(id, { signal: controller.signal }).then((answer) => {
        if (controller.signal.aborted) return;
        if (answer.ok) {
          setLatest(answer.data);
          if (!openStatuses.has(answer.data.status)) return refresh((n) => n + 1);
        }
        timer = setTimeout(read, Date.now() - started < FAST_FOR_MS ? FAST_MS : SLOW_MS);
      });
    timer = setTimeout(read, FAST_MS);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [id, open, accountTick, refresh]);

  return shown;
}
