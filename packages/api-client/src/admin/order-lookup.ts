import { adminCall } from '../operator';
import type { CallOptions } from '../http';
import type { TradeOrder } from '../orders';
import type { ReadResult } from './members';

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

/** One order in the operators' search: the screen's order plus who placed it and from where (manual or a strategy). */
export type AdminOrderRow = {
  order: TradeOrder & { createdAt: string; closeReason: string | null };
  userId: string;
  market: string;
  currency: string;
  source: string;
  strategyId: string | null;
  updatedAt: string;
};
export type AdminOrderPage = { orders: AdminOrderRow[]; nextCursor: string | null };

export type AdminOrderDetail = {
  row: AdminOrderRow;
  events: {
    version: number;
    type: string;
    from: string | null;
    to: string;
    cause: string;
    rejectKind: string | null;
    rejectCode: string | null;
    attention: string | null;
    traceId: string | null;
    at: string;
  }[];
  fills: { executionNo: string; quantity: string; price: string; executedAt: string }[];
};

/** Without a member or an account the period is at most 31 days (Seoul dates, default the last 7). */
export type OrderLookup = {
  userId?: string;
  accountId?: string;
  symbol?: string;
  status?: string;
  from?: string;
  to?: string;
  cursor?: string | null;
};

const query = (values: Record<string, string | null | undefined>) =>
  new URLSearchParams(Object.entries(values).filter((entry): entry is [string, string] => !!entry[1])).toString();

export const searchOrders = (reason: string, input: OrderLookup, base: Base = {}) =>
  adminCall<ReadResult<AdminOrderPage>>(`/admin/v1/orders?${query({ reason, ...input })}`, base);

/** `userId` from a member page: trade answers only if that member owns the order. */
export const fetchAdminOrder = (orderId: string, reason: string, userId?: string, base: Base = {}) =>
  adminCall<ReadResult<AdminOrderDetail>>(
    `/admin/v1/orders/${encodeURIComponent(orderId)}?${query({ reason, userId })}`,
    base,
  );
