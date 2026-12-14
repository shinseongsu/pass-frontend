import { adminCall } from '../operator';
import type { CallOptions } from '../http';

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

/** One broker or exchange server's health; `UNREACHABLE` when it did not answer in 2 seconds. */
export type BrokerHealth = { server: string; status: string; broker?: string; failure?: string };

export type KisBalanceHolding = {
  symbol: string;
  name: string;
  quantity: string;
  averagePrice: string | null;
  currentPrice: string | null;
  valuation: string | null;
  profit: string | null;
  profitRate: string | null;
};
/** The server's own KIS paper account (kr-demo or us-demo). No account number is ever sent. */
export type KisBalance = {
  environment: string;
  asOf: string;
  currency: 'KRW' | 'USD';
  summary: Record<'valuation' | 'purchaseAmount' | 'profit' | 'cash' | 'totalAssets', string | null>;
  holdings: KisBalanceHolding[];
};

export type FeedHealth = { market: string; broker: string; component: string; status: string; since?: string | null };
export type QuoteHealth = {
  state: 'OK' | 'DEGRADED' | 'DOWN';
  since?: string | null;
  checkedAt?: string;
  feeds?: FeedHealth[];
};

/** One audit line (02 4.2). Lines are never changed; a result is a second line of the same operation. */
export type AuditLine = {
  id: number;
  operationId: string;
  /** READ = one line of a customer lookup (02 6.3.1); actions have REQUESTED and COMPLETED. */
  phase: 'REQUESTED' | 'COMPLETED' | 'READ';
  action: string;
  actorOperatorId: string;
  targetServer: string;
  targetId: string | null;
  reason: string | null;
  result: string;
  errorCode: string | null;
  stepUp: string | null;
  clientIpMasked: string;
  occurredAt: string;
};

export const fetchBrokers = (base: Base = {}) => adminCall<{ brokers: BrokerHealth[] }>('/admin/v1/brokers', base);

export const fetchKisBalance = (environment: 'kr-demo' | 'us-demo', base: Base = {}) =>
  adminCall<KisBalance>(`/admin/v1/brokers/kis/balance?environment=${environment}`, base);

export const fetchQuoteHealth = (base: Base = {}) => adminCall<QuoteHealth>('/admin/v1/market', base);

export const fetchAudit = (limit = 100, action = '', base: Base = {}) => {
  const query = new URLSearchParams({ limit: String(limit) });
  if (action) query.set('action', action);
  return adminCall<{ lines: AuditLine[] }>(`/admin/v1/audit?${query}`, base);
};

export const fetchLinks = (base: Base = {}) => adminCall<{ links: Record<string, string> }>('/admin/v1/links', base);
