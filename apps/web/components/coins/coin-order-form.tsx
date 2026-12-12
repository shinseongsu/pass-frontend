'use client';
import { useState } from 'react';
import { coinUnit, formatCoin, formatWon, type CryptoPair } from '@pass/api-client';
import { FormAlert } from '@/components/auth/fields';
import { byAmount, useCoinOrder, type CoinDraft } from '@/hooks/use-coin-order';
import { orderStatusText, rejectReason } from '@/lib/order-text';
import { CoinInputs } from './coin-inputs';

type Props = {
  accountId: string | null;
  symbol: string;
  price: string | null;
  cash: string | null;
  held: string | null;
  pair: CryptoPair | null;
};

const FEE = 0.0005;
const MIN = 5000;

/** What the order is worth in won: the amount of a market buy, price × quantity otherwise. */
const worth = (draft: CoinDraft, price: string | null) =>
  byAmount(draft) ? Number(draft.amount) : Number(draft.orderType === 'LIMIT' ? draft.price : price) * Number(draft.quantity);

/** At most 8 decimals for coins (C-6). The server refuses more instead of cutting, so the screen says so first. */
const eightDecimals = (text: string) => /^\d+(\.\d{1,8})?$/.test(text.trim());

/**
 * 얼마에 얼마나? Limit (price and quantity), market buy (won to spend) or market sell (quantity) — Upbit's three (C-2).
 * The press opens a confirm line with the estimate (fee 0.05%, C-5) and any 유의·주의 warning (C-9); the second press sends.
 */
export function CoinOrderForm({ accountId, symbol, price, cash, held, pair }: Props) {
  const [draft, setDraft] = useState<CoinDraft>({ side: 'BUY', orderType: 'LIMIT', symbol, price: price ?? '', quantity: '', amount: '' });
  const [confirm, setConfirm] = useState(false);
  const order = useCoinOrder(accountId);
  const set = (patch: Partial<CoinDraft>) => {
    setDraft((old) => ({ ...old, ...patch }));
    setConfirm(false);
    order.forget();
  };
  const value = worth(draft, price);
  const fields = byAmount(draft) ? [draft.amount] : draft.orderType === 'LIMIT' ? [draft.price, draft.quantity] : [draft.quantity];
  const shaped = fields.every(eightDecimals) && Number.isFinite(value) && value > 0;
  const small = shaped && value < MIN;
  const word = draft.side === 'BUY' ? '매수' : '매도';
  const warn = pair?.warning ? '유의 종목이에요' : pair && pair.cautions.length > 0 ? '주의 종목이에요' : null;
  const result = order.result;
  return (
    <div className="coin-order">
      <CoinInputs draft={draft} set={set} cash={cash} held={held} symbol={symbol} />
      <dl className="order-facts">
        <div>
          <dt>주문 금액</dt>
          <dd>{shaped ? `${byAmount(draft) ? '' : '약 '}${formatWon(String(value))}` : '—'}</dd>
        </div>
        <div>
          <dt>수수료 (추정 0.05%)</dt>
          <dd>{shaped ? formatWon(String(value * FEE)) : '—'}</dd>
        </div>
      </dl>
      {small && <p className="order-warn-line">최소 주문 금액은 5,000원이에요</p>}
      {fields.some((text) => text.trim() !== '' && !eightDecimals(text)) && (
        <p className="order-warn-line">숫자로, 소수는 8자리까지 넣어 주세요</p>
      )}
      {confirm && !result ? (
        <div className="coin-confirm" role="group" aria-label="주문 확인">
          <p className="order-question">
            {coinUnit(symbol)} {byAmount(draft) ? `${formatWon(draft.amount)}어치` : formatCoin(draft.quantity, symbol)}를 {word}할까요?
          </p>
          {warn && <p className="order-warn-line">{warn} · 가상 매매라 주문은 받지만 실제 거래에서는 조심해야 해요</p>}
          <p className="muted-note">가상 주문이라 업비트로 나가지 않아요 · 안 팔린 주문은 취소할 때까지 기다려요</p>
          <FormAlert error={order.error} />
          <button type="button" className={`order-primary ${draft.side.toLowerCase()}`} disabled={order.busy} onClick={() => order.send(draft)}>
            {order.busy ? '보내는 중' : order.retrying ? '같은 주문으로 다시 보내기' : `${word}하기`}
          </button>
          <button type="button" className="order-secondary" onClick={() => setConfirm(false)}>
            고치기
          </button>
        </div>
      ) : (
        <button type="button" className={`order-primary ${draft.side.toLowerCase()}`} disabled={!shaped || small || !accountId}
          onClick={() => setConfirm(true)}>
          {word} 주문
        </button>
      )}
      {result && (
        <p className={`order-status${result.status === 'REJECTED' ? ' refused' : ''}`} role="status">
          {result.status === 'REJECTED' && result.rejectCode
            ? rejectReason(result.rejectCode)
            : result.status === 'ACCEPTED' ? '주문을 받았어요 · 체결되면 아래 최근 주문에 보여요' : orderStatusText[result.status]}
        </p>
      )}
    </div>
  );
}
