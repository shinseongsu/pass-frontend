import { callApi, type CallOptions } from './http';

/**
 * One order as trade-server returns it (05 6-1). Orders go to virtual accounts only (`kr-virtual`, `us-virtual`).
 * `status` UNKNOWN means "being confirmed": the screen must not send again with a new `clientOrderId`.
 */
export type TradeOrder = {
  orderId: string;
  clientOrderId: string;
  accountId: string;
  environment: 'kr-virtual' | 'us-virtual' | 'crypto-virtual';
  symbol: string;
  side: 'BUY' | 'SELL';
  orderType: 'LIMIT' | 'MARKET';
  quantity: string;
  price: string | null;
  /** KRW to spend of a coin market buy (19-d). */
  amount?: string | null;
  status: 'CREATED' | 'SENDING' | 'ACCEPTED' | 'PARTIALLY_FILLED' | 'FILLED' | 'CANCELED' | 'REJECTED' | 'UNKNOWN';
  rejectKind: string | null;
  rejectCode: string | null;
  message: string | null;
  filledQuantity: string;
  avgFillPrice: string | null;
  replayed: boolean;
};

export type NewOrder = {
  clientOrderId: string;
  accountId: string;
  environment: 'kr-virtual' | 'us-virtual' | 'crypto-virtual';
  symbol: string;
  exchangeCode: string | null;
  side: 'BUY' | 'SELL';
  orderType: 'LIMIT' | 'MARKET';
  quantity: string;
  price: string | null;
  currency: 'KRW' | 'USD';
  /** Coins (19-d C-2): a market buy sends the KRW to spend here and no quantity. */
  amount?: string | null;
};

/** The user's order limits (05 6-7). Shown only when an order goes over one (A7). */
export type RiskLimits = {
  market: 'DOMESTIC' | 'OVERSEAS';
  provisional: boolean;
  limits: {
    maxOrderAmountKrw: string;
    maxOrderQty: string;
    maxDailyOrderCount: number;
    maxDailyBuyAmountKrw: string;
    maxPriceDeviationPct: string;
  };
  today: { tradeDate: string; orderCount: number; buyAmountKrw: string } | null;
};

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

/** A new order. Sending the same `clientOrderId` again returns the same order (`replayed`), never a second one. */
export const placeOrder = (order: NewOrder, base: Base = {}) =>
  callApi<TradeOrder>('/api/v1/orders', { ...base, method: 'POST', body: order, retryLogin: true });

/** One order as it is now. The answer panel reads it again until the order settles (UNKNOWN never means "send again"). */
export const fetchOrder = (orderId: string, base: Base = {}) =>
  callApi<TradeOrder>(`/api/v1/orders/${encodeURIComponent(orderId)}`, { ...base, retryLogin: true });

export const cancelOrder = (orderId: string, base: Base = {}) =>
  callApi<TradeOrder>(`/api/v1/orders/${encodeURIComponent(orderId)}/cancel`, { ...base, method: 'POST', body: {}, retryLogin: true });

export const fetchRiskLimits = (market: 'DOMESTIC' | 'OVERSEAS', accountId: string | null, base: Base = {}) => {
  const account = accountId ? `&accountId=${encodeURIComponent(accountId)}` : '';
  return callApi<RiskLimits>(`/api/v1/risk/limits?market=${market}${account}`, { ...base, retryLogin: true });
};
