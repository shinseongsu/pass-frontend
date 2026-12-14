import { adminCall } from '../operator';
import type { CallOptions } from '../http';
import type { AdminActionResult } from './risk';

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

/** An order whose result is not known yet (05 6-6). IDs only; no account numbers. */
export type UnknownOrder = {
  orderId: string;
  userId: string;
  accountId: string;
  environment: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  orderType: string;
  quantity: string;
  sendAttempts: number;
  unknownSince: string;
  minutes: number;
};

/** A virtual account whose new orders stopped after a ledger difference (09 9장). */
export type LedgerHold = {
  accountId: string;
  userId: string;
  market: string;
  hold: string;
  differences: string[];
  checkedAt: string | null;
};

const post = (body: unknown, base: Base) => ({ ...base, method: 'POST' as const, body });

export const fetchUnknownOrders = (base: Base = {}) =>
  adminCall<{ orders: UnknownOrder[]; count: number }>('/admin/v1/orders/unknown', base);

/** Asks broker-virtual once more for this order. It never sends the order again. */
export const recheckOrder = (orderId: string, reason: string, base: Base = {}) =>
  adminCall<AdminActionResult<{ status: string; resolved: boolean }>>(
    `/admin/v1/orders/${encodeURIComponent(orderId)}/recheck`,
    post({ reason }, base),
  );

export const fetchLedgerHolds = (base: Base = {}) => adminCall<{ holds: LedgerHold[] }>('/admin/v1/ledger/holds', base);

export const runLedgerCheck = (market: string, reason: string, base: Base = {}) =>
  adminCall<AdminActionResult<{ checked: number; mismatched: number }>>(
    '/admin/v1/ledger/checks',
    post({ market, reason }, base),
  );

/** Lifted only when the ledger matches again (409 LEDGER_STILL_MISMATCHED otherwise). OTP needed. */
export const releaseHold = (accountId: string, reason: string, otp: string, base: Base = {}) =>
  adminCall<AdminActionResult<{ released: boolean }>>(
    `/admin/v1/ledger/holds/${encodeURIComponent(accountId)}/release`,
    post({ reason, otp }, base),
  );

export const runPremarket = (market: 'DOMESTIC' | 'US', reason: string, base: Base = {}) =>
  adminCall<AdminActionResult>(`/admin/v1/instruments/premarket/${market}`, post({ reason }, base));
