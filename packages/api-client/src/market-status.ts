import { callApi, type CallOptions } from './http';

/**
 * Where the regular session stands (A8). Times are ISO instants or null when the server does not know them (then the
 * line leaves that part out). `closingAuctionStartsAt` is when the closing call auction begins (domestic 15:20).
 */
export type MarketNow = {
  market: 'DOMESTIC' | 'US';
  tradeDate: string;
  tradingDay: boolean;
  session: string | null;
  at: string;
  closesAt?: string | null;
  nextOpenAt?: string | null;
  closingAuctionStartsAt?: string | null;
};

/** Whole quote feed health (B9). Only DEGRADED or DOWN puts a strip on top of every screen. */
export type MarketHealth = { state: 'OK' | 'DEGRADED' | 'DOWN'; since?: string | null };

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

export const fetchMarketNow = (market: 'DOMESTIC' | 'US', base: Base = {}) =>
  callApi<MarketNow>(`/api/v1/calendar/now?market=${market}`, { ...base, retryLogin: true });

export const fetchMarketHealth = (base: Base = {}) =>
  callApi<MarketHealth>('/api/v1/market/health', { ...base, retryLogin: true });
