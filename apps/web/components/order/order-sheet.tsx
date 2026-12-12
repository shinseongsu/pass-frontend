'use client';
import { useState } from 'react';
import { useOrderSend } from '@/hooks/use-order-send';
import { ConfirmStep } from './confirm-step';
import type { OrderContext, OrderInput } from './order-context';
import { OrderResult } from './order-result';
import { PriceStep } from './price-step';
import { QuantityStep } from './quantity-step';

type Step = 'price' | 'quantity' | 'confirm';
const steps: { id: Step; label: string }[] = [
  { id: 'price', label: '가격' },
  { id: 'quantity', label: '수량' },
  { id: 'confirm', label: '확인' },
];

type Props = { ctx: OrderContext; side: 'BUY' | 'SELL'; onSide: (side: 'BUY' | 'SELL') => void };

/**
 * The order on the stock screen: ① price → ② quantity → ③ confirm (always), then the answer, which follows the order's
 * real state. Changing anything drops the pending clientOrderId so the next press is a new order.
 */
export function OrderSheet({ ctx, side, onSide }: Props) {
  const start = (): OrderInput => ({ orderType: 'LIMIT', price: ctx.price == null ? '' : String(ctx.price), quantity: '' });
  const [input, setInput] = useState<OrderInput>(start);
  const [step, setStep] = useState<Step>('price');
  const order = useOrderSend(ctx.accountId, ctx.market);

  // The first price may arrive after the sheet opened: fill it in once while the field is still empty.
  const [seeded, setSeeded] = useState(ctx.price != null);
  if (!seeded && ctx.price != null && input.price === '') {
    setSeeded(true);
    setInput((old) => ({ ...old, price: String(ctx.price) }));
  }

  // Only a real change makes a new order. Moving between steps keeps the id: after a 5xx the first order may exist (S-25).
  const set = (patch: Partial<OrderInput>) => {
    if ((Object.keys(patch) as (keyof OrderInput)[]).some((key) => patch[key] !== input[key])) order.forget();
    setInput((old) => ({ ...old, ...patch }));
  };
  const go = (to: Step) => setStep(to);
  const restart = () => {
    order.reset();
    setInput(start());
    setStep('price');
  };
  const send = () =>
    void order.send({ side, orderType: input.orderType, symbol: ctx.symbol, exchangeCode: ctx.exchange, quantity: input.quantity, price: input.price });

  const current = steps.findIndex((s) => s.id === step);
  return (
    <section className="order-sheet" aria-label="주문">
      <div className="order-sides" role="tablist" aria-label="매수 매도">
        {(['BUY', 'SELL'] as const).map((value) => (
          <button key={value} type="button" role="tab" aria-selected={side === value}
            className={`order-side ${value.toLowerCase()}`} onClick={() => { onSide(value); restart(); }}>
            {value === 'BUY' ? '매수' : '매도'}
          </button>
        ))}
      </div>
      {order.result ? (
        <OrderResult order={order.result} name={ctx.name} limits={ctx.limits} again={restart} />
      ) : (
        <>
          <ol className="order-steps" aria-label="주문 단계">
            {steps.map((s, i) => (
              <li key={s.id} aria-current={i === current ? 'step' : undefined}>
                {i < current ? (
                  <button type="button" onClick={() => go(s.id)}>{s.label}</button>
                ) : (
                  <span>{s.label}</span>
                )}
              </li>
            ))}
          </ol>
          {step === 'price' && <PriceStep ctx={ctx} side={side} input={input} set={set} next={() => go('quantity')} />}
          {step === 'quantity' && <QuantityStep ctx={ctx} side={side} input={input} set={set} next={() => go('confirm')} />}
          {step === 'confirm' && (
            <ConfirmStep ctx={ctx} side={side} input={input} send={send} back={() => go('quantity')}
              busy={order.busy} retrying={order.retrying} error={order.error} />
          )}
        </>
      )}
    </section>
  );
}
