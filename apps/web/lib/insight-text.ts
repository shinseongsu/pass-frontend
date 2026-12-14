import type { DisclosureStock, GraphAction } from '@pass/api-client';

/** 출처 표시: which public service a disclosure came from (DART 공시는 금융감독원, EDGAR는 미국 SEC). */
export const sourceName = (source: string) => (source === 'DART' ? '금융감독원 DART' : source === 'EDGAR' ? '미국 SEC EDGAR' : source);

const md = (y: number, m: number, d: number, withYear: boolean) => `${withYear ? `${y}년 ` : ''}${m}월 ${d}일`;

/**
 * A disclosure's day in plain words, in the market's own date: DART gives the receipt day (Seoul), EDGAR the acceptance
 * time, shown as the New York day it was filed (a filing in the US evening is already the next day in Seoul).
 * `source` may be the docId (`EDGAR:…`).
 */
export function filedOn(iso: string, source = 'DART', now = new Date()): string {
  const day = new Date(iso);
  const timeZone = source.startsWith('EDGAR') ? 'America/New_York' : 'Asia/Seoul';
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: 'numeric', day: 'numeric' })
    .formatToParts(day);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return md(get('year'), get('month'), get('day'), get('year') !== now.getFullYear());
}

/** `2026-12-21` → `12월 21일` (dates of the 권리 schedule are already the market's own day). */
export const plainDay = (date: string | null) => {
  if (!date) return null;
  const [y, m, d] = date.split('-').map(Number);
  return md(y, m, d, y !== new Date().getFullYear());
};

/** The screen of a stock when we know its exchange; null otherwise (the name is shown without a link). */
export const stockHref = (stock: { exchange: string | null; symbol: string }) =>
  stock.exchange ? `/instruments/${encodeURIComponent(stock.exchange)}/${encodeURIComponent(stock.symbol)}` : null;

export const stockLabel = (stock: DisclosureStock) => stock.name ?? stock.symbol;

/** One line of the 권리 schedule: what it is and the day that matters. */
export function actionLine(action: GraphAction): { title: string; detail: string } {
  if (action.type === 'CASH_DIVIDEND') {
    const per = action.cashPerShare ? `주당 ${Number(action.cashPerShare).toLocaleString('ko-KR')}${action.currency === 'USD' ? '달러' : '원'}` : '배당';
    const when = plainDay(action.payDate) ? `${plainDay(action.payDate)} 지급` : plainDay(action.recordDate) ? `기준일 ${plainDay(action.recordDate)}` : '';
    return { title: `현금배당 ${per}`, detail: when };
  }
  const kind = action.type === 'SPLIT' ? '주식분할' : '주식병합';
  const day = plainDay(action.effectiveDate ?? action.exDate);
  return { title: `${kind}${action.ratio ? ` ${action.ratio}` : ''}`, detail: day ? `${day}부터 새 가격` : '' };
}
