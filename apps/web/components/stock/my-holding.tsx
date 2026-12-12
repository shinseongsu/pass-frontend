import { formatMoney, formatRate, qty, tone, type Holding } from '@pass/api-client';

/** 내 건 얼마예요? Only when this instrument is held; nothing otherwise. */
export function MyHolding({ holding }: { holding: Holding | undefined }) {
  if (!holding) return null;
  const noQuote = holding.priceStatus === 'NO_QUOTE' || holding.valuation == null;
  return (
    <section className="panel" aria-label="내 보유">
      <h2 className="section-title">내 보유</h2>
      <p className="muted-note">{qty(holding.quantity)}주 · 평가금</p>
      <div className="holding-figure">
        <p className="stock-holding-value">{noQuote ? '시세 없음' : formatMoney(holding.valuation, holding.currency)}</p>
        {!noQuote && (
          <p className={`stock-holding-gain ${tone(holding.profit)}`}>
            {formatMoney(holding.profit, holding.currency, true)} ({formatRate(holding.profitRate)})
          </p>
        )}
      </div>
      {holding.priceStatus === 'OWNER_ONLY' && holding.currentPrice != null && (
        <p className="muted-note">현재가 {formatMoney(holding.currentPrice, holding.currency)} (내 계좌에만 표시)</p>
      )}
      <p className="muted-note">
        평균 매수가 {formatMoney(holding.averagePrice, holding.currency)} · 매도 가능 {qty(holding.availableQuantity)}주
      </p>
    </section>
  );
}
