'use client';
import { useEffect, useState } from 'react';
import { useAtomValue } from 'jotai';
import {
  fetchVirtualAccounts,
  fetchVirtualBalance,
  fetchVirtualOrders,
  type ApiError,
  type VirtualBalance,
  type VirtualOrder,
  type VirtualTerms,
} from '@pass/api-client';
import { virtualRefreshAtom } from '@pass/state';

export type CoinAccount = {
  accountId: string | null;
  /** 회차 (B4): 1 until the coin account is reset. */
  round: number;
  terms: VirtualTerms | null;
  balance: VirtualBalance | null;
  orders: VirtualOrder[];
  error: ApiError | null;
  loading: boolean;
};

const EVERY_MS = 5000;

/**
 * The coin account (19-d C-1, `crypto-virtual`): opened by the server on the first visit, like the stock accounts.
 * Balance and orders are read again every 5 seconds and after each order, so a resting order's fill shows up.
 */
export function useCoinAccount(): CoinAccount {
  const refresh = useAtomValue(virtualRefreshAtom);
  const [accountId, setAccountId] = useState<string | null>(null);
  const [round, setRound] = useState(1);
  const [terms, setTerms] = useState<VirtualTerms | null>(null);
  const [tick, setTick] = useState(0);
  const [data, setData] = useState<Omit<CoinAccount, 'accountId' | 'round' | 'terms' | 'loading'>>({
    balance: null,
    orders: [],
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();
    void fetchVirtualAccounts({ signal: controller.signal }).then((result) => {
      if (controller.signal.aborted) return;
      if (!result.ok) return setData((old) => ({ ...old, error: result.error }));
      setTerms(result.data.terms);
      const coin = result.data.accounts.find((item) => item.market === 'CRYPTO');
      setAccountId(coin?.accountId ?? null);
      setRound(coin?.generation ?? 1);
    });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setTick((n) => n + 1), EVERY_MS);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!accountId) return;
    const controller = new AbortController();
    const signal = controller.signal;
    void Promise.all([
      fetchVirtualBalance(accountId, { signal }),
      fetchVirtualOrders(accountId, { signal }),
    ]).then(([balance, orders]) => {
      if (signal.aborted) return;
      setData({
        balance: balance.ok ? balance.data : null,
        orders: orders.ok ? orders.data.orders : [],
        error: !balance.ok ? balance.error : !orders.ok ? orders.error : null,
      });
    });
    return () => controller.abort();
  }, [accountId, refresh, tick]);

  return { accountId, round, terms, ...data, loading: !data.error && data.balance === null };
}
