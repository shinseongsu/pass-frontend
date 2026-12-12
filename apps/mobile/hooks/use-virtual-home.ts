import { useEffect, useState } from 'react';
import {
  fetchVirtualAccounts,
  fetchVirtualBalance,
  fetchVirtualDaily,
  type ApiError,
  type DailyClose,
  type VirtualBalance,
  type VirtualOverview,
} from '@pass/api-client';
import { apiBaseUrl } from '../lib/config';

type Market = 'DOMESTIC' | 'OVERSEAS';
type Home = {
  overview: VirtualOverview | null;
  balance: VirtualBalance | null;
  closes: DailyClose[];
  error: ApiError | null;
};
const empty: Home = { overview: null, balance: null, closes: [], error: null };

/** The signed-in user's virtual account for one market: rules, balance and the daily closes (for today's return). */
export function useVirtualHome(market: Market, version: number) {
  const [home, setHome] = useState<Home & { key: string }>({ key: '', ...empty });
  const key = `${market}:${version}`;
  useEffect(() => {
    const controller = new AbortController();
    const base = { baseUrl: apiBaseUrl, signal: controller.signal };
    void (async () => {
      const overview = await fetchVirtualAccounts(base);
      if (controller.signal.aborted) return;
      if (!overview.ok) return setHome({ key, ...empty, error: overview.error });
      const account = overview.data.accounts.find((a) => a.market === market);
      if (!account) return setHome({ key, ...empty, overview: overview.data });
      const [balance, daily] = await Promise.all([
        fetchVirtualBalance(account.accountId, base),
        fetchVirtualDaily(account.accountId, base),
      ]);
      if (controller.signal.aborted) return;
      setHome({
        key,
        overview: overview.data,
        balance: balance.ok ? balance.data : null,
        closes: daily.ok ? daily.data.closes : [],
        error: balance.ok ? null : balance.error,
      });
    })();
    return () => controller.abort();
  }, [market, key]);
  return { ...home, loading: home.key !== key };
}
