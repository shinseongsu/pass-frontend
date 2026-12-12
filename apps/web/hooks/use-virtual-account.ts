'use client';
import { useEffect, useState } from 'react';
import { useAtomValue, useSetAtom } from 'jotai';
import {
  fetchVirtualAccounts,
  fetchVirtualBalance,
  fetchVirtualOrders,
  type ApiError,
  type VirtualBalance,
  type VirtualOrder,
  type VirtualOverview,
} from '@pass/api-client';
import { virtualMarketAtom, virtualRefreshAtom } from '@pass/state';
import { applyValuation, useAccountStream, type AccountLive } from './use-account-stream';

export type VirtualData = {
  overview: VirtualOverview | null;
  accountId: string | null;
  balance: VirtualBalance | null;
  orders: VirtualOrder[];
  error: ApiError | null;
  loading: boolean;
  live: AccountLive;
};

/**
 * The signed-in user's accounts, then the selected market's balance and recent orders. The server opens the accounts
 * on the first visit (09 7장). A late answer for another market is dropped.
 */
export function useVirtualAccount(): VirtualData {
  const market = useAtomValue(virtualMarketAtom);
  const refresh = useAtomValue(virtualRefreshAtom);
  const bump = useSetAtom(virtualRefreshAtom);
  const [overview, setOverview] = useState<VirtualOverview | null>(null);
  const [detail, setDetail] = useState<Omit<VirtualData, 'overview' | 'loading' | 'live'>>({
    accountId: null,
    balance: null,
    orders: [],
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();
    void fetchVirtualAccounts({ signal: controller.signal }).then((result) => {
      if (controller.signal.aborted) return;
      if (result.ok) setOverview(result.data);
      else setDetail((old) => ({ ...old, error: result.error }));
    });
    return () => controller.abort();
  }, []);

  const account = overview?.accounts.find((item) => item.market === market);
  useEffect(() => {
    if (!account) return;
    const controller = new AbortController();
    const signal = controller.signal;
    void Promise.all([
      fetchVirtualBalance(account.accountId, { signal }),
      fetchVirtualOrders(account.accountId, { signal }),
    ]).then(([balance, orders]) => {
      if (signal.aborted) return;
      setDetail({
        accountId: account.accountId,
        balance: balance.ok ? balance.data : null,
        orders: orders.ok ? orders.data.orders : [],
        error: !balance.ok ? balance.error : !orders.ok ? orders.error : null,
      });
    });
    return () => controller.abort();
  }, [account, refresh]);

  // Live updates (03 6.2). The stream's own balance wins once it has sent one (it may arrive before or after the REST
  // answer, and every change sends a new snapshot); valuations patch it. An order event reloads the lists.
  const id = account?.accountId ?? null;
  const [streamed, setStreamed] = useState<{ id: string | null; balance: VirtualBalance | null }>({ id: null, balance: null });
  const live = useAccountStream(id, {
    snapshot: (balance) => setStreamed({ id, balance }),
    valuation: (value) =>
      setStreamed((old) => (old.id === id && old.balance ? { id, balance: applyValuation(old.balance, value) } : old)),
    order: () => bump((n) => n + 1),
  });

  // Loading until the answer for the account now on screen has arrived (a tab switch shows the old one meanwhile).
  const loading = !detail.error && (!account || detail.accountId !== account.accountId);
  const shown = detail.accountId === account?.accountId ? detail : { ...detail, balance: null, orders: [] };
  const balance = streamed.id !== null && streamed.id === id ? streamed.balance : shown.balance;
  return { overview, accountId: account?.accountId ?? null, balance, orders: shown.orders, error: detail.error, loading, live };
}
