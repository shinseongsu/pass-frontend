import type { DailyClose } from './virtual';

/** A3·B8: returns against the opening cash, per market. Unknown inputs give null (shown as "—"), never a guess. */

const zone = { DOMESTIC: 'Asia/Seoul', OVERSEAS: 'America/New_York' } as const;
export const marketToday = (market: 'DOMESTIC' | 'OVERSEAS', now = new Date()) =>
  now.toLocaleDateString('en-CA', { timeZone: zone[market] });

export type Gain = { amount: number; rate: number } | null;

const gain = (total: number | null, base: number | null): Gain =>
  total == null || base == null || !(base > 0) || !Number.isFinite(total) ? null : { amount: total - base, rate: ((total - base) / base) * 100 };

const num = (value: string | null | undefined) => (value == null || value === '' ? null : Number(value));

/** Total assets now against the opening cash (시작 금액 대비). */
export const sinceStart = (total: string | null | undefined, opening: string | null | undefined) => gain(num(total), num(opening));

/** Today: against the last close before today's date in the market's own time zone. */
export function todayGain(total: string | null | undefined, closes: DailyClose[], market: 'DOMESTIC' | 'OVERSEAS', now = new Date()): Gain {
  const date = marketToday(market, now);
  const before = closes.filter((c) => c.tradeDate < date && c.totalAssets != null);
  const last = before.at(-1);
  return gain(num(total), num(last?.totalAssets));
}
