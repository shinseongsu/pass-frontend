import type { AccountSnapshot } from './account';
import { callApi, type CallOptions } from './http';
import type { TradeOrder } from './orders';

/** One virtual account of the signed-in user (09 6.2). `crypto-virtual` is the coin account (19-d, KRW). */
export type VirtualAccount = {
  accountId: string;
  broker: 'VIRTUAL';
  environment: 'kr-virtual' | 'us-virtual' | 'crypto-virtual';
  market: 'DOMESTIC' | 'OVERSEAS' | 'CRYPTO';
  currency: 'KRW' | 'USD';
  orderEnabled: boolean;
  /** 회차 (B4): 1 for the first account of the market, +1 per reset. */
  generation?: number;
  /** When this round opened (ISO). */
  openedAt?: string;
};

/** The answer of a reset (B4): the new round's account. The old one is closed and its record kept. */
export type AccountReset = {
  accountId: string;
  previousAccountId: string;
  market: VirtualAccount['market'];
  generation: number;
  openedAt: string;
  canceledOrders: number;
};

/**
 * The numbers behind the accounts. Opening cash was settled on 2026-12-10 (B3), so `provisional` is no longer shown.
 * Rates are fractions as decimal strings (`"0.00015"` = 0.015%). Fees and taxes on screen are estimates (B5).
 */
export type FeeRates = { commissionRate: string; sellTaxRate: string };

export type VirtualTerms = {
  provisional: boolean;
  openingCash: Partial<Record<VirtualAccount['market'], string>>;
  /** Each market's default type (stocks, coins). */
  fees: Partial<Record<VirtualAccount['market'], FeeRates>>;
  /** Rates per instrument type (B5: domestic ETF·ETN pay no sell tax). Missing type = `fees`. */
  feesByType?: Partial<Record<VirtualAccount['market'], Record<string, FeeRates>>>;
  settlement: string;
  marketOrderBufferRate: string;
  /** Smallest order per market in the account currency (coins: 5,000원). */
  minOrderAmount?: Partial<Record<VirtualAccount['market'], string>>;
};

/** The rates an order of [type] pays in [market]: its own row, else the market's default (as broker-virtual does). */
export function feeFor(terms: VirtualTerms | undefined, market: VirtualAccount['market'], type?: string | null) {
  return (type ? terms?.feesByType?.[market]?.[type] : undefined) ?? terms?.fees[market];
}

/** Same shape as the paper account screen, for a virtual environment. */
export type VirtualBalance = Omit<AccountSnapshot, 'environment'> & { environment: VirtualAccount['environment'] };

export type VirtualOverview = { accounts: VirtualAccount[]; terms: VirtualTerms };

/**
 * Status: ACCEPTED (waiting), FILLED, CANCELED, REJECTED (`rejectCode` says why). Read from the account copy (9단계,
 * `read-mode: COPY`) the list holds trade's orders, so trade's other states appear too (CREATED·SENDING·PARTIALLY_FILLED·UNKNOWN).
 */
export type VirtualOrder = {
  orderId: string;
  symbol: string;
  exchange: string;
  side: 'BUY' | 'SELL';
  orderType: 'LIMIT' | 'MARKET';
  quantity: string;
  limitPrice: string | null;
  status: TradeOrder['status'];
  rejectCode: string | null;
  filledQuantity: string;
  averageFillPrice: string | null;
  acceptedAt: string;
  /** KRW to spend of a coin market buy (19-d); its quantity is 0 until the fill. */
  orderAmount?: string | null;
};

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;
const options = (base: Base) => ({ ...base, retryLogin: true });

export const fetchVirtualAccounts = (base: Base = {}) => callApi<VirtualOverview>('/api/v1/accounts', options(base));

export const fetchVirtualBalance = (accountId: string, base: Base = {}) =>
  callApi<VirtualBalance>(`/api/v1/accounts/balance?accountId=${encodeURIComponent(accountId)}`, options(base));

export const fetchVirtualOrders = (accountId: string, base: Base = {}) =>
  callApi<{ orders: VirtualOrder[] }>(`/api/v1/accounts/orders?accountId=${encodeURIComponent(accountId)}`, options(base));

/**
 * B4: start this market's account over with the opening cash. Refusals are 409 with a sentence to show
 * (`RESET_MARKET_OPEN`, `RESET_ALREADY_TODAY`, `ACCOUNT_CLOSED`).
 */
export const resetVirtualAccount = (accountId: string, base: Base = {}) =>
  callApi<AccountReset>(`/api/v1/accounts/${encodeURIComponent(accountId)}/reset`, { ...options(base), method: 'POST', body: {} });

/** Account SSE (03 6.2): `snapshot` (a whole balance), `valuation`, `order`, `status`, `heartbeat`. */
export const accountStreamPath = (accountId: string) => `/api/v1/accounts/stream?accountId=${encodeURIComponent(accountId)}`;

/** One holding revalued from a live trade price (at most once a second per symbol). Amounts are strings. */
export type AccountValuation = {
  symbol: string;
  currentPrice: string;
  valuation: string;
  profit: string | null;
  profitRate: string | null;
  priceChangeRate: string | null;
  priceStatus: 'OWNER_ONLY' | null;
  tradedAt: string;
};

/**
 * One trading day's close (03 9.3), written once after the close. `realizedPnl` is derived from the day before
 * (`realizedPnlEstimated`); null when there is no earlier close. Amounts are strings or null (never guessed).
 */
export type DailyClose = {
  tradeDate: string;
  market: 'DOMESTIC' | 'OVERSEAS';
  currency: 'KRW' | 'USD';
  cash: string | null;
  valuation: string | null;
  totalAssets: string | null;
  realizedPnl: string | null;
  realizedPnlEstimated: boolean;
  unrealizedPnl: string | null;
};

/** Closes from `from` to `to` (ISO dates, at most 366 days); without them the server's default range. */
export const fetchVirtualDaily = (accountId: string, base: Base & { from?: string; to?: string } = {}) => {
  const { from, to, ...rest } = base;
  const range = (from ? `&from=${from}` : '') + (to ? `&to=${to}` : '');
  return callApi<{ closes: DailyClose[] }>(
    `/api/v1/accounts/daily?accountId=${encodeURIComponent(accountId)}${range}`,
    options(rest),
  );
};
