'use client';
import { useRef, useState } from 'react';
import { useSetAtom } from 'jotai';
import { placeOrder, type ApiError, type NewOrder, type TradeOrder } from '@pass/api-client';
import { virtualRefreshAtom } from '@pass/state';

/** What the coin order form holds. A market buy uses [amount] (원), every other order [quantity] (C-2). */
export type CoinDraft = {
  side: 'BUY' | 'SELL';
  orderType: 'LIMIT' | 'MARKET';
  symbol: string;
  price: string;
  quantity: string;
  amount: string;
};

export const byAmount = (draft: Pick<CoinDraft, 'side' | 'orderType'>) => draft.side === 'BUY' && draft.orderType === 'MARKET';

/** The order trade-server gets (05 6-1, 19-d): `crypto-virtual`, Upbit, KRW. */
export const coinOrder = (clientOrderId: string, accountId: string, draft: CoinDraft): NewOrder => ({
  clientOrderId,
  accountId,
  environment: 'crypto-virtual',
  symbol: draft.symbol,
  exchangeCode: 'UPBIT',
  side: draft.side,
  orderType: draft.orderType,
  quantity: byAmount(draft) ? '0' : draft.quantity.trim(),
  price: draft.orderType === 'LIMIT' ? draft.price.trim() : null,
  currency: 'KRW',
  amount: byAmount(draft) ? draft.amount.trim() : null,
});

/** Results that may still change on the server: a retry reuses the same clientOrderId (S-21, as on the stock screen). */
const unsettled = (status: number) => status === 0 || status >= 500;

/** Sends one coin order; one `clientOrderId` per order until an answer comes or the input changes. */
export function useCoinOrder(accountId: string | null) {
  const [result, setResult] = useState<TradeOrder | null>(null);
  const [error, setError] = useState<ApiError | null>(null);
  const [busy, setBusy] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const pending = useRef<string | null>(null);
  const refresh = useSetAtom(virtualRefreshAtom);

  const forget = () => {
    pending.current = null;
    setRetrying(false);
    setError(null);
    setResult(null);
  };

  async function send(draft: CoinDraft) {
    if (!accountId || busy) return;
    pending.current ??= crypto.randomUUID();
    setBusy(true);
    setError(null);
    const answer = await placeOrder(coinOrder(pending.current, accountId, draft));
    setBusy(false);
    if (answer.ok) {
      pending.current = null;
      setRetrying(false);
      setResult(answer.data);
    } else {
      if (!unsettled(answer.status)) pending.current = null;
      setRetrying(pending.current !== null);
      setError(answer.error);
    }
    refresh((n) => n + 1);
  }

  return { send, result, error, busy, retrying, forget };
}
