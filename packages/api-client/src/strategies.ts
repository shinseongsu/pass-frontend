import { callApi, type CallOptions } from './http';

/** 07 A4-1: the three kinds of a user's strategy. */
export type StrategyKind = 'PRICE_CONDITION' | 'REGULAR_BUY' | 'RULE';

export type RuleConditionInput = {
  type: 'MA_CROSS_UP' | 'MA_CROSS_DOWN' | 'PRICE_ABOVE' | 'PRICE_BELOW' | 'CHANGE_RATE_ABOVE' | 'CHANGE_RATE_BELOW';
  shortBars?: number;
  longBars?: number;
  price?: string;
  percent?: string;
};

/** Settings per kind as stored; amounts are strings so nothing is rounded. */
export type StrategyParams = {
  trigger?: 'PRICE_GTE' | 'PRICE_LTE';
  triggerPrice?: string;
  side?: 'BUY' | 'SELL';
  orderType?: 'LIMIT' | 'MARKET';
  orderPrice?: string;
  quantity?: string;
  amount?: string;
  cycle?: 'DAILY' | 'WEEKLY' | 'MONTHLY';
  dayOfWeek?: string;
  dayOfMonth?: number;
  conditions?: RuleConditionInput[];
  cooldownMinutes?: number;
};

export type Strategy = {
  id: string;
  name: string;
  kind: StrategyKind;
  environment: string;
  market: 'DOMESTIC' | 'OVERSEAS' | 'CRYPTO';
  exchange: string;
  symbol: string;
  params: StrategyParams;
  enabled: boolean;
  state: 'ACTIVE' | 'TRIGGERED' | 'DONE';
  stopReason: string | null;
  nextRunOn: string | null;
  ordersToday: number;
  createdAt: string;
  version: number;
  userId?: string;
  /** T-1: price-condition attempts that did not go through, the day of the next try, and why the last one failed. */
  attempt?: number;
  retryOn?: string | null;
  lastRejectCode?: string | null;
  /** T-4: LIVE, LIMITED (no quotes: the subscription limit), or null when unknown. */
  quoteState?: 'LIVE' | 'LIMITED' | null;
  /** 07 A7 권리락일: a rule resting today for this split (SPLIT, REVERSE_SPLIT), else null. */
  restingFor?: string | null;
};

export type StrategyList = { strategies: Strategy[]; killSwitchOn: boolean; maxPerUser: number };

/** One judgement: an order sent (BUY/SELL) or skipped, with the order's result when there was one. */
export type StrategyRun = {
  id: string;
  strategyId: string;
  strategyName: string | null;
  kind: 'BUY' | 'SELL' | 'SKIP';
  reason: string;
  inputs: Record<string, unknown>;
  clientOrderId: string | null;
  orderId: string | null;
  orderResult: string | null;
  rejectCode: string | null;
  createdAt: string;
  userId?: string;
};

export type NewStrategy = {
  name: string;
  kind: StrategyKind;
  environment: string;
  symbol: string;
  exchangeCode?: string;
  params: StrategyParams;
};

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;
const post = (body: unknown, base: Base) => ({ ...base, method: 'POST' as const, body, retryLogin: true });

export const fetchStrategies = (base: Base = {}) => callApi<StrategyList>('/api/v1/strategies', { ...base, retryLogin: true });

export const fetchStrategyRuns = (limit = 50, base: Base = {}) =>
  callApi<{ runs: StrategyRun[] }>(`/api/v1/strategies/runs?limit=${limit}`, { ...base, retryLogin: true });

export const createStrategy = (body: NewStrategy, base: Base = {}) => callApi<Strategy>('/api/v1/strategies', post(body, base));

/**
 * Turning on needs the password again (사용자 결정 2026-12-13): first a one-time token for this strategy, then the
 * enable call carrying it. Turning off never asks.
 */
export async function enableStrategy(id: string, password: string, base: Base = {}) {
  const stepUp = await callApi<{ stepUpToken: string; expiresAt: string }>(
    '/api/v1/auth/step-up',
    post({ password, purpose: 'STRATEGY_ENABLE', target: id }, base),
  );
  if (!stepUp.ok) return stepUp;
  return enableStrategyWithToken(id, stepUp.data.stepUpToken, base);
}

/** Turning on with a one-time token already in hand (T-6: the one a social login again gave back). */
export const enableStrategyWithToken = (id: string, token: string, base: Base = {}) =>
  callApi<Strategy>(`/api/v1/strategies/${encodeURIComponent(id)}/enable`, {
    ...post({}, base),
    headers: { 'X-Step-Up-Token': token },
  });

export const disableStrategy = (id: string, base: Base = {}) =>
  callApi<Strategy>(`/api/v1/strategies/${encodeURIComponent(id)}/disable`, post({}, base));

export const deleteStrategy = (id: string, base: Base = {}) =>
  callApi<null>(`/api/v1/strategies/${encodeURIComponent(id)}`, { ...base, method: 'DELETE', retryLogin: true });
