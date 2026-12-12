'use client';
import { useRef, useState } from 'react';
import { useSetAtom } from 'jotai';
import { placeOrder, type ApiError, type NewOrder, type TradeOrder } from '@pass/api-client';
import { virtualRefreshAtom } from '@pass/state';

export type OrderDraft = {
  side: 'BUY' | 'SELL';
  orderType: 'LIMIT' | 'MARKET';
  symbol: string;
  exchangeCode: string;
  quantity: string;
  price: string;
};

/**
 * Results that may still change on the server: a retry must reuse the same clientOrderId (02 6.1.6). Any 5xx counts:
 * trade may have stored (and sent) the order before failing, and reusing the id is harmless when it did not.
 */
const unsettled = (status: number) => status === 0 || status >= 500;

/**
 * Sends one order. One `clientOrderId` per order: made on the first press of the confirm button, kept after a lost
 * answer so pressing again cannot make a second order (S-21), dropped once an answer arrived or the input changed.
 */
export function useOrderSend(accountId: string | null, market: 'DOMESTIC' | 'OVERSEAS') {
  const [result, setResult] = useState<TradeOrder | null>(null);
  const [error, setError] = useState<ApiError | null>(null);
  const [busy, setBusy] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const pending = useRef<string | null>(null);
  const refresh = useSetAtom(virtualRefreshAtom);

  /** The input changed: the next press is a new order. */
  const forget = () => {
    pending.current = null;
    setRetrying(false);
    setError(null);
  };
  const reset = () => {
    forget();
    setResult(null);
  };

  async function send(draft: OrderDraft) {
    if (!accountId || busy) return;
    pending.current ??= crypto.randomUUID();
    const domestic = market === 'DOMESTIC';
    const order: NewOrder = {
      clientOrderId: pending.current,
      accountId,
      environment: domestic ? 'kr-virtual' : 'us-virtual',
      symbol: draft.symbol.trim().toUpperCase(),
      exchangeCode: domestic ? null : draft.exchangeCode,
      side: draft.side,
      orderType: draft.orderType,
      quantity: draft.quantity.trim(),
      price: draft.orderType === 'LIMIT' ? draft.price.trim() : null,
      currency: domestic ? 'KRW' : 'USD',
    };
    setBusy(true);
    setError(null);
    const answer = await placeOrder(order);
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

  return { send, result, error, busy, retrying, forget, reset };
}
