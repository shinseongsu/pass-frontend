import type { CalendarDay, MarketNow } from '@pass/api-client';

const KST = 'Asia/Seoul';
const hm = (iso: string) =>
  new Date(iso).toLocaleTimeString('ko-KR', { timeZone: KST, hour: '2-digit', minute: '2-digit', hour12: false });
const ymd = (date: Date) => date.toLocaleDateString('en-CA', { timeZone: KST });

/** "오늘 09:00", "내일 09:00", "12월 14일(월) 09:00" in Korean time. */
export function when(iso: string, now = new Date()): string {
  const day = ymd(new Date(iso));
  if (day === ymd(now)) return `오늘 ${hm(iso)}`;
  if (day === ymd(new Date(now.getTime() + 86_400_000))) return `내일 ${hm(iso)}`;
  const [, month, date] = day.split('-').map(Number);
  const weekday = '일월화수목금토'[new Date(`${day}T12:00:00+09:00`).getUTCDay()];
  return `${month}월 ${date}일(${weekday}) ${hm(iso)}`;
}

export type MarketTime = { open: boolean | null; closesAt: string | null; nextOpenAt: string | null; auctionAt: string | null };

/** A8: one line about the regular session, or null when nothing is known. 15:20~15:30 is the closing call auction. */
export function marketLine(time: MarketTime, now = new Date()): string | null {
  const { open, closesAt, nextOpenAt, auctionAt } = time;
  if (open && closesAt) {
    const t = now.getTime();
    if (auctionAt && t >= Date.parse(auctionAt) && t < Date.parse(closesAt)) {
      return `마감 동시호가 중 · ${hm(closesAt)}에 체결`;
    }
    return `장 중 · ${hm(closesAt)} 마감`;
  }
  if (open === false && nextOpenAt) return `장이 끝났어요 · 다음 장 ${when(nextOpenAt, now)}`;
  return null;
}

export const fromNow = (now: MarketNow): MarketTime => ({
  open: now.session === 'REGULAR',
  closesAt: now.closesAt ?? null,
  nextOpenAt: now.nextOpenAt ?? null,
  auctionAt: now.closingAuctionStartsAt ?? null,
});

/** Without MarketNow: the regular sessions of the coming days give the close and the next open (no auction time). */
export function fromCalendar(days: CalendarDay[], now = new Date()): MarketTime {
  const t = now.getTime();
  const regular = days.flatMap((d) => d.sessions.filter((s) => s.session === 'REGULAR'));
  const current = regular.find((s) => Date.parse(s.opensAt) <= t && t < Date.parse(s.closesAt));
  const next = regular.find((s) => Date.parse(s.opensAt) > t);
  // No regular session in the whole window means the calendar is not loaded: say nothing rather than "closed".
  if (regular.length === 0) return { open: null, closesAt: null, nextOpenAt: null, auctionAt: null };
  return { open: Boolean(current), closesAt: current?.closesAt ?? null, nextOpenAt: next?.opensAt ?? null, auctionAt: null };
}
