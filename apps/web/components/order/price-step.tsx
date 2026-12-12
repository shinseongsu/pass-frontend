import { formatMoney } from '@pass/api-client';
import { stepPrice, tickFix } from '@/lib/order-math';
import { NumberInput } from './number-input';
import type { OrderContext, OrderInput } from './order-context';

type Props = {
  ctx: OrderContext;
  side: 'BUY' | 'SELL';
  input: OrderInput;
  set: (patch: Partial<OrderInput>) => void;
  next: () => void;
};

const plain = (value: number) => String(value);

/** ① 얼마에? Limit or market. The limit price starts at the current price and moves by the tick of its band. */
export function PriceStep({ ctx, side, input, set, next }: Props) {
  const buy = side === 'BUY';
  const money = (value: number | null) => formatMoney(value == null ? null : String(value), ctx.currency);
  const price = Number(input.price);
  const valid = input.orderType === 'MARKET' ? ctx.price != null : price > 0;
  const fix = input.orderType === 'LIMIT' && valid ? tickFix(price, ctx.bands) : null;
  const diff = ctx.price != null && valid ? price - ctx.price : null;
  const buffer = Math.round(ctx.bufferRate * 100);
  return (
    <div className="order-step">
      <h3 className="order-question">얼마에 {buy ? '살까요' : '팔까요'}?</h3>
      <div className="segmented" role="tablist" aria-label="주문 방식">
        {(['LIMIT', 'MARKET'] as const).map((type) => (
          <button key={type} type="button" role="tab" className="segment" aria-selected={input.orderType === type}
            onClick={() => set({ orderType: type })}>
            {type === 'LIMIT' ? '지정가' : '시장가'}
          </button>
        ))}
      </div>
      {input.orderType === 'LIMIT' ? (
        <>
          <div className="price-input">
            <button type="button" className="step-button" aria-label="한 호가 내리기" disabled={!valid}
              onClick={() => set({ price: plain(stepPrice(price, ctx.bands, -1)) })}>−</button>
            <label>
              <span className="sr-only">지정가 ({ctx.currency === 'KRW' ? '원' : '달러'})</span>
              <NumberInput value={input.price} decimal={ctx.currency !== 'KRW'} aria-invalid={fix !== null}
                onValue={(price) => set({ price })} />
            </label>
            <button type="button" className="step-button" aria-label="한 호가 올리기" disabled={!valid}
              onClick={() => set({ price: plain(stepPrice(price, ctx.bands, 1)) })}>+</button>
          </div>
          {fix ? (
            <div className="order-warn" role="alert">
              <p>이 가격대는 {money(fix[1] - fix[0])} 단위로 주문할 수 있어요</p>
              <div className="fix-buttons">
                {fix.map((value) => (
                  <button key={value} type="button" className="chip" onClick={() => set({ price: plain(value) })}>
                    {money(value)}으로
                  </button>
                ))}
              </div>
            </div>
          ) : (
            diff !== null && (
              <p className="order-line">
                {diff === 0 ? '현재가와 같아요' : `현재가보다 ${money(Math.abs(diff))} ${diff > 0 ? '높아요' : '낮아요'}`}
              </p>
            )
          )}
          {valid && (
            <p className="order-explain">
              {buy
                ? `${money(price)} 이하로 팔려는 사람이 있으면 사요. 없으면 장이 끝날 때까지 기다려요.`
                : `${money(price)} 이상으로 사려는 사람이 있으면 팔아요. 없으면 장이 끝날 때까지 기다려요.`}
            </p>
          )}
        </>
      ) : (
        <p className="order-explain">
          {ctx.price == null
            ? '아직 가격을 받지 못했어요 · 가격을 받으면 시장가로 주문할 수 있어요'
            : buy
              ? `지금 가격 ${money(ctx.price)} 근처에서 바로 사요 · 가격이 움직여도 살 수 있게 주문 가능 금액을 ${buffer}% 더 잡아 둬요`
              : `지금 가격 ${money(ctx.price)} 근처에서 바로 팔아요`}
        </p>
      )}
      <details className="order-help">
        <summary>지정가·시장가가 뭐예요?</summary>
        <p>지정가는 내가 정한 가격이나 그보다 유리한 가격에만 체결돼요. 시장가는 가격을 정하지 않고 지금 가격으로 바로 체결돼요.</p>
      </details>
      <button type="button" className="order-primary" disabled={!valid || fix !== null} onClick={next}>
        다음
      </button>
    </div>
  );
}
