import type { RiskLimits, TickBand, VirtualTerms } from '@pass/api-client';

/** Everything the order sheet needs about the instrument and the account, gathered by the stock screen. */
export type OrderContext = {
  accountId: string | null;
  market: 'DOMESTIC' | 'OVERSEAS';
  currency: 'KRW' | 'USD';
  symbol: string;
  exchange: string;
  name: string;
  /** Latest price this user may see, or null when none arrived. */
  price: number | null;
  /** A price that is late or from the last close (`STALE`, `DELAYED`, `CLOSED`) says so on the confirm step. */
  priceNote: string | null;
  bands: TickBand[];
  cash: number | null;
  available: number | null;
  fee: VirtualTerms['fees']['DOMESTIC'];
  bufferRate: number;
  limits: RiskLimits | null;
};

export type OrderInput = { orderType: 'LIMIT' | 'MARKET'; price: string; quantity: string };

const n = (value: string) => (value.trim() === '' ? NaN : Number(value.replaceAll(',', '')));

/** The price the amounts are worked out with: the limit price, or the current price for a market order. */
export const unitPrice = (ctx: OrderContext, input: OrderInput) =>
  input.orderType === 'LIMIT' ? n(input.price) : (ctx.price ?? NaN);

export const quantityOf = (input: OrderInput) => n(input.quantity);

/** Order amount; a market buy also holds the buffer (marketOrderBufferRate) until it fills. */
export function amounts(ctx: OrderContext, input: OrderInput) {
  const amount = unitPrice(ctx, input) * quantityOf(input);
  const held = input.orderType === 'MARKET' ? amount * (1 + ctx.bufferRate) : amount;
  return { amount, held };
}

/** The one-order limit in the account currency, when it can be applied on screen (risk counts it in KRW). */
export const amountLimit = (ctx: OrderContext) =>
  ctx.market === 'DOMESTIC' && ctx.limits ? Number(ctx.limits.limits.maxOrderAmountKrw) : null;

export const qtyLimit = (ctx: OrderContext) => (ctx.limits ? Number(ctx.limits.limits.maxOrderQty) : null);
