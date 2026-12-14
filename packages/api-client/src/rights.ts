import { callApi, type CallOptions } from './http';

/**
 * One dividend or split in the user's own virtual account (09 4.2-2). ENTITLED = the holding on the ex-date earns the
 * dividend, the money comes on `payDate` (null = not decided yet); PAID = `netAmount` came in after `taxAmount` was
 * withheld; ADJUSTED = the split changed `quantityBefore` into `quantityAfter`, `fractionCash` paid for the part under one
 * share; SKIPPED = the account closed before payment. Amounts are strings; null = not this kind.
 */
export type AccountCorporateAction = {
  actionId: string;
  actionType: 'CASH_DIVIDEND' | 'SPLIT' | 'REVERSE_SPLIT';
  status: 'ENTITLED' | 'PAID' | 'ADJUSTED' | 'SKIPPED';
  symbol: string;
  exchange: string | null;
  currency: string;
  quantityBefore: string;
  quantityAfter: string | null;
  cashPerShare: string | null;
  grossAmount: string | null;
  taxAmount: string | null;
  netAmount: string | null;
  fractionCash: string | null;
  averagePriceAfter: string | null;
  payDate: string | null;
  createdAt: string;
  paidAt: string | null;
};

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

/** Newest first, at most 100. The server answers 404 for anyone else's account. */
export const fetchAccountCorporateActions = (accountId: string, base: Base = {}) =>
  callApi<{ entries: AccountCorporateAction[] }>(
    `/api/v1/accounts/corporate-actions?accountId=${encodeURIComponent(accountId)}`,
    {
      ...base,
      retryLogin: true,
    },
  );
