import type { TickBand } from '@pass/api-client';

/** Order arithmetic for the order sheet. Numbers on screen only; the server checks everything again. */

const num = (value: string | null | undefined) => (value == null || value === '' ? NaN : Number(value));

/** The tick for [price]: the band whose range holds it (`to` is exclusive, null = no upper end). */
export function tickFor(price: number, bands: TickBand[]): number | null {
  const band = bands.find((b) => price >= num(b.from) && (b.to === null || price < num(b.to)));
  return band ? num(band.tick) : null;
}

/** Rounds away float noise so 0.1 + 0.2 reads 0.3 (prices have at most 4 decimals). */
const tidy = (value: number) => Math.round(value * 10_000) / 10_000;

/** One tick up or down from [price]; going down uses the tick of the band just below. */
export function stepPrice(price: number, bands: TickBand[], direction: 1 | -1): number {
  const tick = tickFor(direction === 1 ? price : price - 1e-9, bands) ?? 1;
  return Math.max(tidy(price + direction * tick), tick);
}

/** The two valid prices around [price] when it does not sit on a tick, or null when it does. */
export function tickFix(price: number, bands: TickBand[]): [number, number] | null {
  const tick = tickFor(price, bands);
  if (!tick || !Number.isFinite(price) || price <= 0) return null;
  const steps = price / tick;
  if (Math.abs(steps - Math.round(steps)) < 1e-9) return null;
  const down = tidy(Math.floor(steps) * tick);
  return [down, tidy(down + tick)];
}

export type Fee = { commissionRate: string; sellTaxRate: string } | undefined;

/** Estimated commission plus (for a sell) tax. Shown as an estimate, never as the final amount (B5). */
export function estimateCost(amount: number, fee: Fee, side: 'BUY' | 'SELL'): number | null {
  if (!fee || !Number.isFinite(amount)) return null;
  const rate = num(fee.commissionRate) + (side === 'SELL' ? num(fee.sellTaxRate) : 0);
  return Number.isFinite(rate) ? amount * rate : null;
}

type MaxInput = {
  side: 'BUY' | 'SELL';
  price: number;
  cash: number | null;
  available: number | null;
  /** One-order limit in the account's currency, when the server sent one we can apply (domestic KRW only). */
  maxAmount: number | null;
  maxQty: number | null;
  fee: Fee;
};

/** Most shares this order can take: buy = min(cash, one-order limit) ÷ (price × (1 + fee)); sell = what is held. */
export function maxQuantity({ side, price, cash, available, maxAmount, maxQty, fee }: MaxInput): number | null {
  const cap = maxQty ?? Infinity;
  if (side === 'SELL') return available == null ? null : Math.min(Math.floor(available), cap);
  if (cash == null || !(price > 0)) return null;
  const budget = Math.min(cash, maxAmount ?? Infinity);
  const rate = fee ? num(fee.commissionRate) || 0 : 0;
  return Math.max(0, Math.min(Math.floor(budget / (price * (1 + rate))), cap));
}

/** How far a limit price sits from the current price, in percent (positive = above). */
export function deviationPct(limit: number, current: number | null): number | null {
  if (current == null || !(current > 0) || !Number.isFinite(limit)) return null;
  return ((limit - current) / current) * 100;
}

/** A2: a limit price more than 10% away earns one warning line on the confirm step (never a block). */
export const FAR_PRICE_PCT = 10;
/** A2: an order using half or more of the order cash asks once more. */
export const BIG_ORDER_SHARE = 0.5;
