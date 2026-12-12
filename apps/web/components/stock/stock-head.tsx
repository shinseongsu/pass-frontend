import { SymbolMark } from '@pass/ds-web';
import { formatMoney, formatRate, time, tone } from '@pass/api-client';
import type { StockQuote } from '@/hooks/use-stock-quote';

type Props = {
  name: string;
  symbol: string;
  exchange: string;
  quote: StockQuote | null;
  failed: boolean;
  marketLine: string | null;
};

/** B9: a late price for this one instrument is said here (and on the order sheet), not across the whole app. */
export const lateNote = (quote: StockQuote | null) => {
  if (!quote || quote.state === 'LIVE') return null;
  if (quote.state === 'CLOSED') return `장 마감 가격이에요${quote.at ? ` · ${time(quote.at)} 기준` : ''}`;
  return `가격이 늦게 들어오고 있어요${quote.at ? ` · ${time(quote.at)} 기준 가격이에요` : ''}`;
};

/** 지금 얼마예요? Name, the price set large, the change from yesterday, and one line about the session. */
export function StockHead({ name, symbol, exchange, quote, failed, marketLine }: Props) {
  const late = lateNote(quote);
  // A late price is a warning; the last close is a plain fact that sits with the session line.
  const warning = late !== null && quote?.state !== 'CLOSED';
  const note = [marketLine, warning ? null : late].filter(Boolean).join(' · ');
  return (
    <header className="panel stock-head" aria-label="현재가">
      <div className="stock-title">
        <SymbolMark name={name} symbol={symbol} size="large" />
        <div>
          <h1 className="stock-name">{name}</h1>
          <p className="stock-code">
            {symbol} · {exchange}
          </p>
        </div>
      </div>
      {quote ? (
        <>
          <p className="stock-price">{formatMoney(quote.price, quote.currency)}</p>
          {quote.change != null && (
            <p className={`stock-change ${tone(quote.change)}`}>
              어제보다 {formatMoney(quote.change, quote.currency, true)} ({formatRate(quote.changeRate)})
            </p>
          )}
        </>
      ) : (
        <p className="stock-price muted">{failed ? '—' : ' '}</p>
      )}
      {failed && !quote && <p className="stock-note">아직 가격을 받지 못했어요 · 잠시 뒤 다시 확인해 주세요</p>}
      {warning && (
        <p className="stock-late" role="status">
          {late}
        </p>
      )}
      {note && <p className="stock-note">{note}</p>}
    </header>
  );
}
