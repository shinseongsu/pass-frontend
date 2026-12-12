import { useState } from 'react';
import { formatMoney, type ApiError } from '@pass/api-client';
import { FormAlert } from '@/components/auth/fields';
import { BIG_ORDER_SHARE, deviationPct, estimateCost, FAR_PRICE_PCT } from '@/lib/order-math';
import { amounts, quantityOf, type OrderContext, type OrderInput } from './order-context';

type Props = {
  ctx: OrderContext;
  side: 'BUY' | 'SELL';
  input: OrderInput;
  send: () => void;
  back: () => void;
  busy: boolean;
  retrying: boolean;
  error: ApiError | null;
};

/**
 * ③ 이대로 할까요? Always shown. Fees and taxes are an estimate (B5). A limit price more than 10% from the current price
 * gets one warning line (A2, never a block; not for market orders). A buy of half or more of the order cash asks once
 * more before it goes.
 */
export function ConfirmStep({ ctx, side, input, send, back, busy, retrying, error }: Props) {
  const [again, setAgain] = useState(false);
  const buy = side === 'BUY';
  const word = buy ? '매수' : '매도';
  const money = (value: number | null) => formatMoney(value == null ? null : String(value), ctx.currency);
  const { amount, held } = amounts(ctx, input);
  const cost = estimateCost(amount, ctx.fee, side);
  const left = buy && ctx.cash != null ? ctx.cash - held - (cost ?? 0) : null;
  const limit = input.orderType === 'LIMIT';
  const gap = limit ? deviationPct(Number(input.price), ctx.price) : null;
  const share = buy && ctx.cash ? held / ctx.cash : 0;
  const big = share >= BIG_ORDER_SHARE;

  if (again) {
    return (
      <div className="order-step">
        <h3 className="order-question">주문 가능 금액의 절반이 넘어요</h3>
        <p className="order-explain">
          {money(held)} · 주문 가능 금액의 {Math.round(share * 100)}%를 써요. 이대로 {word}할까요?
        </p>
        <FormAlert error={error} />
        <button type="button" className={`order-primary ${side.toLowerCase()}`} disabled={busy} onClick={send}>
          {busy ? '보내는 중' : retrying ? '같은 주문으로 다시 보내기' : `그래도 ${word}하기`}
        </button>
        <button type="button" className="order-secondary" onClick={back}>
          수량 바꾸기
        </button>
      </div>
    );
  }
  return (
    <div className="order-step">
      <h3 className="order-question">
        {ctx.name} {quantityOf(input)}주를 {word}할까요?
      </h3>
      <dl className="order-facts">
        <div><dt>주문 방식</dt><dd>{limit ? '지정가' : '시장가'}</dd></div>
        <div><dt>가격</dt><dd>{limit ? money(Number(input.price)) : `지금 가격 약 ${money(ctx.price)}`}</dd></div>
        <div><dt>수량</dt><dd>{quantityOf(input)}주</dd></div>
        <div className="strong"><dt>주문 금액</dt><dd>{money(amount)}</dd></div>
        <div><dt>{buy ? '수수료 (추정)' : '수수료·세금 (추정)'}</dt><dd>{cost == null ? '—' : `약 ${money(cost)}`}</dd></div>
        {left != null && <div><dt>주문 뒤 남는 금액</dt><dd>{money(left)}</dd></div>}
      </dl>
      {gap != null && Math.abs(gap) > FAR_PRICE_PCT && (
        <p className="order-warn-line" role="alert">
          지금 가격 {money(ctx.price)}보다 {Math.round(Math.abs(gap))}% {gap > 0 ? '높아요' : '낮아요'}. 이 가격이 맞는지 한 번
          더 봐 주세요.
        </p>
      )}
      {!limit && <p className="order-line">시장가는 체결 가격이 위 가격과 조금 다를 수 있어요</p>}
      {ctx.priceNote && <p className="order-warn-line">{ctx.priceNote}</p>}
      <p className="order-line muted">가상 주문이라 실제 증권사로 나가지 않아요</p>
      <FormAlert error={error} />
      <button type="button" className={`order-primary ${side.toLowerCase()}`} disabled={busy || !ctx.accountId}
        onClick={() => (big && !retrying ? setAgain(true) : send())}>
        {busy ? '보내는 중' : retrying ? '같은 주문으로 다시 보내기' : `${word}하기`}
      </button>
    </div>
  );
}
