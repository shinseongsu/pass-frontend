import { adminCall } from '../operator';
import type { CallOptions } from '../http';
import type { AdminActionResult } from './risk';

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

/**
 * One dividend or split collected from DART·EDGAR (07 D). Values read from a filing's text wait for an operator's 확인
 * (`confirmed`) before they reach any account; `missing` names what still blocks it. Amounts are strings.
 */
export type CorporateAction = {
  id: string;
  market: 'DOMESTIC' | 'OVERSEAS';
  symbol: string;
  actionType: 'CASH_DIVIDEND' | 'SPLIT' | 'REVERSE_SPLIT';
  status: 'SCHEDULED' | 'ENTITLED' | 'PAID' | 'ADJUSTED' | 'CANCELED';
  confirmed: boolean;
  held: boolean;
  holdReason: string | null;
  source: 'DART' | 'EDGAR';
  sourceDocKey: string | null;
  title: string | null;
  recordDate: string | null;
  exDate: string | null;
  exDateSource: string | null;
  effectiveDate: string | null;
  payDate: string | null;
  ratioFrom: string | null;
  ratioTo: string | null;
  cashPerShare: string | null;
  currency: string | null;
  accounts: number;
  lastError: string | null;
  missing: string[];
  updatedAt: string;
};

export type CollectRun = {
  source: string;
  startedAt: string;
  finishedAt: string;
  result: string;
  fetched: number;
  upserted: number;
  errorCode: string | null;
};

export type CorporateActionList = {
  actions: CorporateAction[];
  /** Whether each source has its key (DART) or User-Agent (EDGAR); off sources are not called. */
  sources: Record<'DART' | 'EDGAR', boolean>;
  runs: CollectRun[];
};

const post = (body: unknown, base: Base) => ({ ...base, method: 'POST' as const, body });

export const fetchCorporateActions = (base: Base = {}) =>
  adminCall<CorporateActionList>('/admin/v1/corporate-actions', base);

/** OTP needed: confirming lets money and shares move in users' accounts. [payDate] fills a pay date the filing left blank. */
export const confirmCorporateAction = (
  id: string,
  reason: string,
  otp: string,
  payDate: string | null,
  base: Base = {},
) =>
  adminCall<AdminActionResult<CorporateAction>>(
    `/admin/v1/corporate-actions/${encodeURIComponent(id)}/confirm`,
    post({ reason, otp, payDate }, base),
  );

export const holdCorporateAction = (id: string, reason: string, base: Base = {}) =>
  adminCall<AdminActionResult<CorporateAction>>(
    `/admin/v1/corporate-actions/${encodeURIComponent(id)}/hold`,
    post({ reason }, base),
  );

/** Collects now and applies what is due, like the schedule does. */
export const runCorporateActions = (reason: string, base: Base = {}) =>
  adminCall<
    AdminActionResult<{
      collected: { source: string; result: string; upserted: number }[];
      applied: unknown[];
    }>
  >('/admin/v1/corporate-actions/run', post({ reason }, base));
