import { adminCall } from '../operator';
import type { CallOptions } from '../http';

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

/** Every customer lookup answers with the ID of its one audit line (02 6.3.1). */
export type ReadResult<T> = T & { readId: string };

/** One customer in the operators' list. The email is masked by auth-server (`ab***@example.com`). */
export type MemberRow = {
  userId: string;
  emailMasked: string | null;
  displayName: string;
  status: 'PENDING_EMAIL' | 'ACTIVE' | 'LOCKED' | 'WITHDRAWN';
  locked: boolean;
  joinedAt: string;
  loginMethods: string[];
};
export type MemberPage = { members: MemberRow[]; nextCursor: string | null };

export type MemberDetail = MemberRow & {
  emailVerified: boolean;
  lockedUntil: string | null;
  lockLevel: number;
  withdrawnAt: string | null;
  social: { provider: string; linkedAt: string; lastLoginAt: string | null }[];
  recentLogins: { type: string; occurredAt: string; ipMasked: string | null; device: string | null }[];
};

/** Search values go in the body, never the address (an email fragment must not reach logs). Dates are Seoul days. */
export type MemberSearch = {
  reason: string;
  email?: string;
  userId?: string;
  joinedFrom?: string;
  joinedTo?: string;
  cursor?: string | null;
  limit?: number;
};

export type AccountHolding = {
  symbol: string;
  name: string;
  exchange: string;
  quantity: string;
  available: string;
  averagePrice: string | null;
  currentPrice: string | null;
  valuation: string | null;
  profit: string | null;
  profitRate: string | null;
};

/** One virtual account from account-server's copy. `closeReason: 'RESET'` = an old round (초기화 이력). */
export type MemberAccount = {
  accountId: string;
  market: 'DOMESTIC' | 'OVERSEAS' | 'CRYPTO';
  environment: string;
  currency: string;
  generation: number;
  openedAt: string | null;
  closeReason: string | null;
  status: string;
  snapshotAt: string | null;
  balance: {
    asOf: string;
    cash: string | null;
    valuation: string | null;
    purchaseAmount: string | null;
    profit: string | null;
    totalAssets: string | null;
  } | null;
  holdings: AccountHolding[];
};

export type LedgerLine = {
  entryId: string;
  entryType: string;
  cashDelta: string;
  reservedDelta: string;
  symbol: string | null;
  quantityDelta: string | null;
  price: string | null;
  orderId: string | null;
  actionId: string | null;
  cashAfter: string;
  occurredAt: string;
};
export type LedgerPage = { accountId: string; market: string; currency: string; lines: LedgerLine[]; nextCursor: string | null };
export type LedgerQuery = { from?: string; to?: string; type?: string; cursor?: string | null };

const id = encodeURIComponent;
const query = (values: Record<string, string | null | undefined>) =>
  new URLSearchParams(Object.entries(values).filter((entry): entry is [string, string] => !!entry[1])).toString();

export const searchMembers = (input: MemberSearch, base: Base = {}) =>
  adminCall<ReadResult<MemberPage>>('/admin/v1/members/search', { ...base, method: 'POST', body: input });

export const fetchMember = (userId: string, reason: string, base: Base = {}) =>
  adminCall<ReadResult<MemberDetail>>(`/admin/v1/members/${id(userId)}?${query({ reason })}`, base);

/** The full address: a reason and the operator's OTP every time. Keep it on the page that asked, nowhere else. */
export const revealMemberEmail = (userId: string, reason: string, otp: string, base: Base = {}) =>
  adminCall<ReadResult<{ userId: string; email: string }>>(`/admin/v1/members/${id(userId)}/email`, {
    ...base,
    method: 'POST',
    body: { reason, otp },
  });

export const fetchMemberAccounts = (userId: string, reason: string, base: Base = {}) =>
  adminCall<ReadResult<{ userId: string; accounts: MemberAccount[] }>>(
    `/admin/v1/members/${id(userId)}/accounts?${query({ reason })}`,
    base,
  );

export const fetchMemberLedger = (userId: string, accountId: string, reason: string, input: LedgerQuery, base: Base = {}) =>
  adminCall<ReadResult<LedgerPage>>(
    `/admin/v1/members/${id(userId)}/accounts/${id(accountId)}/ledger?${query({ reason, ...input })}`,
    base,
  );
