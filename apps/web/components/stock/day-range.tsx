import { formatMoney, type MarketQuote } from '@pass/api-client';

const num = (value: string | null | undefined) => (value == null || value === '' ? null : Number(value));

/**
 * 오늘 가격은 어디쯤이에요? Today's low to high from the quote, with the current price on it. Drawn only when the quote
 * has all three; otherwise nothing (no invented range). A price history chart needs a backend API that does not exist yet.
 */
export function DayRange({ quote, price, currency }: { quote: MarketQuote | null; price: number | null; currency: string }) {
  const low = num(quote?.low);
  const high = num(quote?.high);
  if (low == null || high == null || price == null || !(high > low)) return null;
  const at = (value: number) => `${Math.min(100, Math.max(0, ((value - low) / (high - low)) * 100))}%`;
  const open = num(quote?.open);
  const money = (value: number) => formatMoney(String(value), currency);
  return (
    <section className="panel day-range" aria-label="오늘 가격 범위">
      <h2 className="section-title">오늘 가격 범위</h2>
      <div className="range-track" role="img" aria-label={`저가 ${money(low)}, 고가 ${money(high)}, 지금 ${money(price)}`}>
        {open != null && (
          <span className="range-fill" style={{ left: at(Math.min(open, price)), right: `calc(100% - ${at(Math.max(open, price))})` }} />
        )}
        <span className="range-now" style={{ left: at(price) }} />
      </div>
      <div className="range-ends">
        <span>
          저가<strong>{money(low)}</strong>
        </span>
        <span>
          고가<strong>{money(high)}</strong>
        </span>
      </div>
      {open != null && <p className="muted-note">시가 {money(open)} · 색칠한 곳은 시가부터 지금까지예요</p>}
    </section>
  );
}
