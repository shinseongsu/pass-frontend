import { callApi, type CallOptions } from './http';
import type { NewStrategy } from './strategies';

/** 07 A15-7: one fake order of a backtest. Amounts and quantities are plain strings. */
export type BacktestOrder = {
  at: string;
  side: 'BUY' | 'SELL';
  reason: string;
  status: 'FILLED' | 'REJECTED' | 'CANCELLED' | 'SKIPPED' | 'OPEN';
  price: string | null;
  quantity: string | null;
  amount: string | null;
  fee: string | null;
  tax: string | null;
  code: string | null;
};

export type BacktestResult = {
  source: string;
  attribution: string;
  visibility: 'SHARED' | 'OWNER_ONLY';
  currency: string;
  interval: '1d' | '1m';
  bars: number;
  firstBarOn: string | null;
  lastBarOn: string | null;
  initialCash: string;
  finalValue: string;
  cash: string;
  holdingQuantity: string;
  returnRate: string;
  maxDrawdownRate: string;
  totalFee: string;
  totalTax: string;
  filledOrders: number;
  orders: BacktestOrder[];
  equity: { at: string; value: string }[];
};

export type Backtest = {
  id: string;
  strategyId: string | null;
  strategyName: string | null;
  kind: NewStrategy['kind'];
  market: 'DOMESTIC' | 'OVERSEAS' | 'CRYPTO';
  symbol: string;
  interval: '1d' | '1m';
  from: string;
  to: string;
  status: 'QUEUED' | 'RUNNING' | 'DONE' | 'FAILED';
  errorCode: string | null;
  createdAt: string;
  finishedAt: string | null;
  result: BacktestResult | null;
};

/** A saved strategy by ID, or a draft with the create fields (no name needed). Empty days = the longest range to today. */
export type BacktestSubject = { strategyId: string } | Omit<NewStrategy, 'name'>;

export type NewBacktest = BacktestSubject & {
  from?: string;
  to?: string;
  interval?: '1d' | '1m';
};

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

export const startBacktest = (body: NewBacktest, base: Base = {}) =>
  callApi<Backtest>('/api/v1/strategies/backtests', { ...base, method: 'POST', body, retryLogin: true });

export const fetchBacktest = (id: string, base: Base = {}) =>
  callApi<Backtest>(`/api/v1/strategies/backtests/${encodeURIComponent(id)}`, { ...base, retryLogin: true });
