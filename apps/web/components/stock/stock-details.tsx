import { formatMoney, qty, type InstrumentDetail, type MarketQuote } from '@pass/api-client';
import { tickFor } from '@/lib/order-math';

type Props = { detail: InstrumentDetail | null; quote: MarketQuote | null; currency: string };

/** Deeper facts folded away: yesterday's close, the day's range, volume, the price limit and the tick at this price. */
export function StockDetails({ detail, quote, currency }: Props) {
  const money = (value: string | null | undefined) => formatMoney(value, currency);
  const tick = quote && detail ? tickFor(Number(quote.price), detail.tickBands) : null;
  const limit = detail?.priceLimit;
  const rows: [string, string][] = [
    ['전일가', money(quote?.prevClose)],
    ['시가', money(quote?.open)],
    ['고가', money(quote?.high)],
    ['저가', money(quote?.low)],
    ['거래량', quote?.volume ? `${qty(quote.volume)}주` : '—'],
    ['가격 제한', !limit ? '—' : limit.kind === 'NONE' ? '없어요' : `어제 가격의 ±${Number(limit.rate)}%`],
    ['호가 단위', tick == null ? '—' : `${money(String(tick))} (이 가격대)`],
  ];
  return (
    <details className="panel stock-details">
      <summary>자세히</summary>
      <dl className="order-facts">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {quote?.attribution && <p className="muted-note">출처: {quote.attribution}</p>}
    </details>
  );
}
