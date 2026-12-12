import { formatMoney } from '@pass/api-client';
import { maxQuantity } from '@/lib/order-math';
import { NumberInput } from './number-input';
import { amountLimit, amounts, qtyLimit, quantityOf, unitPrice, type OrderContext, type OrderInput } from './order-context';

type Props = {
  ctx: OrderContext;
  side: 'BUY' | 'SELL';
  input: OrderInput;
  set: (patch: Partial<OrderInput>) => void;
  next: () => void;
};

/** What stops this quantity, in words, with the quantity that would work. Limits are named only when crossed (A7). */
function problem(ctx: OrderContext, side: 'BUY' | 'SELL', input: OrderInput, max: number | null) {
  const qty = quantityOf(input);
  const money = (value: number) => formatMoney(String(value), ctx.currency);
  const most = max == null ? '' : ` · 지금은 최대 ${max}주까지 ${side === 'BUY' ? '살' : '팔'} 수 있어요`;
  const qtyCap = qtyLimit(ctx);
  if (qtyCap != null && qty > qtyCap) return `한 번에 ${qtyCap}주까지 주문할 수 있어요${most}`;
  if (side === 'SELL') {
    return ctx.available != null && qty > ctx.available ? `매도할 수 있는 수량은 ${ctx.available}주예요` : null;
  }
  const { amount, held } = amounts(ctx, input);
  const cap = amountLimit(ctx);
  if (ctx.cash != null && held > ctx.cash) return `${money(Math.ceil(held - ctx.cash))} 부족해요${most}`;
  if (cap != null && amount > cap) return `한 번에 ${money(cap)}까지 주문할 수 있어요${most}`;
  return null;
}

/** ② 몇 주? Quick picks or typed, the amount it makes, and what is left to order with. */
export function QuantityStep({ ctx, side, input, set, next }: Props) {
  const buy = side === 'BUY';
  const price = unitPrice(ctx, input) * (input.orderType === 'MARKET' && buy ? 1 + ctx.bufferRate : 1);
  const max = maxQuantity({
    side,
    price,
    cash: ctx.cash,
    available: ctx.available,
    maxAmount: amountLimit(ctx),
    maxQty: qtyLimit(ctx),
    fee: ctx.fee,
  });
  const qty = quantityOf(input);
  const whole = Number.isInteger(qty) && qty > 0;
  const issue = whole ? problem(ctx, side, input, max) : null;
  const { amount } = amounts(ctx, input);
  const picks = [1, 5, 10].filter((n) => max == null || n < max);
  return (
    <div className="order-step">
      <h3 className="order-question">몇 주 {buy ? '살까요' : '팔까요'}?</h3>
      <label className="qty-input">
        <NumberInput value={input.quantity} placeholder="0" aria-label="수량" aria-invalid={issue !== null}
          onValue={(quantity) => set({ quantity })} />
        <span>주</span>
      </label>
      <div className="fix-buttons" role="group" aria-label="빠른 선택">
        {picks.map((n) => (
          <button key={n} type="button" className="chip" onClick={() => set({ quantity: String(n) })}>
            {n}주
          </button>
        ))}
        {max != null && max > 0 && (
          <button type="button" className="chip" onClick={() => set({ quantity: String(max) })}>
            최대 {max}주
          </button>
        )}
      </div>
      <dl className="order-facts">
        <div>
          <dt>{input.orderType === 'MARKET' ? '주문 금액 (지금 가격 기준)' : '주문 금액'}</dt>
          <dd>{formatMoney(whole ? String(amount) : '0', ctx.currency)}</dd>
        </div>
        <div>
          <dt>{buy ? '주문 가능 금액' : '매도 가능'}</dt>
          <dd>{buy ? formatMoney(ctx.cash == null ? null : String(ctx.cash), ctx.currency) : `${ctx.available ?? '—'}주`}</dd>
        </div>
      </dl>
      {issue && (
        <div className="order-warn" role="alert">
          <p>{issue}</p>
          {max != null && max > 0 && (
            <button type="button" className="chip" onClick={() => set({ quantity: String(max) })}>
              최대 {max}주로 바꾸기
            </button>
          )}
        </div>
      )}
      <button type="button" className="order-primary" disabled={!whole || issue !== null} onClick={next}>
        다음
      </button>
    </div>
  );
}
