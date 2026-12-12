'use client';
import { useEffect, useRef, useState } from 'react';
import { accountStreamPath, refreshLogin, type AccountValuation, type VirtualBalance } from '@pass/api-client';

export type AccountLive = 'off' | 'connecting' | 'LIVE' | 'STALE' | 'retrying';

type Handlers = {
  snapshot: (balance: VirtualBalance) => void;
  valuation: (value: AccountValuation) => void;
  order: () => void;
};

const REOPEN_MS = 3_000;

/**
 * The account's SSE (03 6.2) while the account is on screen. Every (re)connect starts with a whole `snapshot`, so there
 * is nothing to resume. A refused stream (often an expired login) refreshes the login once and opens again.
 */
export function useAccountStream(accountId: string | null, handlers: Handlers): AccountLive {
  const [live, setLive] = useState<AccountLive>('off');
  const handlersRef = useRef(handlers);
  useEffect(() => {
    handlersRef.current = handlers;
  });

  useEffect(() => {
    if (!accountId) return;
    let source: EventSource | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let stopped = false;
    const read = <T,>(event: Event) => JSON.parse((event as MessageEvent).data) as T;
    const open = () => {
      setLive('connecting');
      source = new EventSource(accountStreamPath(accountId), { withCredentials: true });
      source.addEventListener('snapshot', (event) => handlersRef.current.snapshot(read<VirtualBalance>(event)));
      source.addEventListener('valuation', (event) => handlersRef.current.valuation(read<AccountValuation>(event)));
      source.addEventListener('order', () => handlersRef.current.order());
      source.addEventListener('status', (event) => setLive(read<{ status: 'LIVE' | 'STALE' }>(event).status));
      source.addEventListener('auth-expired', () => {
        source?.close();
        setLive('retrying');
        void refreshLogin().finally(() => {
          if (!stopped) timer = setTimeout(open, REOPEN_MS);
        });
      });
      source.onerror = () => {
        setLive('retrying');
        if (source?.readyState !== EventSource.CLOSED || stopped) return;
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
      setLive('off');
    };
  }, [accountId]);

  return live;
}

/** A balance with one holding revalued; totals follow only when every holding has a value (as the server does). */
export function applyValuation(balance: VirtualBalance, value: AccountValuation): VirtualBalance {
  const holdings = balance.holdings.map((h) =>
    h.symbol === value.symbol
      ? { ...h, currentPrice: value.currentPrice, valuation: value.valuation, profit: value.profit, profitRate: value.profitRate,
          priceChangeRate: value.priceChangeRate, priceStatus: value.priceStatus ?? undefined }
      : h,
  );
  const known = holdings.every((h) => h.valuation !== null);
  const valuation = known ? holdings.reduce((sum, h) => sum + Number(h.valuation), 0) : null;
  const { summary } = balance;
  // Money strings, summed in 1/10000 steps so float noise never reaches the screen.
  const fixed = (n: number) => String(Math.round(n * 10_000) / 10_000);
  const cash = summary.totalAssets !== null && summary.valuation !== null ? Number(summary.totalAssets) - Number(summary.valuation) : null;
  return {
    ...balance,
    holdings,
    summary: {
      ...summary,
      valuation: valuation === null ? summary.valuation : fixed(valuation),
      profit: valuation === null || summary.purchaseAmount === null ? summary.profit : fixed(valuation - Number(summary.purchaseAmount)),
      totalAssets: valuation === null || cash === null ? summary.totalAssets : fixed(cash + valuation),
    },
  };
}
