import {
  cautionText,
  coinUnit,
  formatCoinPrice,
  formatRate,
  tone,
  type CoinQuote,
  type CryptoPair,
} from '@pass/api-client';
import { SymbolMark } from '@pass/ds-web';
import type { Shown } from '@/hooks/use-coin-market';

type Props = {
  symbol: string;
  quote: Shown<CoinQuote>;
  pair: CryptoPair | null;
  ownPrice?: string | null;
};

/**
 * The coin's name, price and change. The change is the exchange's own (C-7): Upbit counts from 오전 9시 (UTC 0시), so it says
 * so; "오늘 손익" of the account counts from midnight instead. 유의·주의 are a warning only (C-9).
 */
export function CoinQuoteLine({ symbol, quote, pair, ownPrice = null }: Props) {
  const value = quote.value;
  const base = value?.sourceId === 'BITHUMB' ? '빗썸 · 자정 대비' : '업비트 · 오전 9시 대비';
  const cautions = pair?.cautions.map((kind) => cautionText[kind] ?? kind) ?? [];
  return (
    <div className="coin-quote" aria-live="polite">
      <div className="stock-title">
        <SymbolMark name={coinUnit(symbol)} symbol={symbol} />
        <p className="coin-name">
          <strong>{pair?.nameKo ?? coinUnit(symbol)}</strong>
          <span className="muted-note"> {symbol}</span>
        </p>
      </div>
      {value ? (
        <p className="coin-price">
          <strong>{formatCoinPrice(value.price)}</strong>
          <span className={tone(value.changeRate)}> {formatRate(value.changeRate)}</span>
          <span className="muted-note"> {base}</span>
        </p>
      ) : (
        <>
          {ownPrice != null && (
            <p className="coin-price">
              <strong>{formatCoinPrice(ownPrice)}</strong>
              <span className="muted-note"> 현재가 (내 계좌에만 표시)</span>
            </p>
          )}
          <p className="muted-note">
            {quote.hidden
              ? '업비트 시세는 아직 다른 사용자에게 보여 드릴 수 없어요 · 주문과 내 계좌 평가는 업비트 가격으로 돼요'
              : quote.error?.code === 'SYMBOL_NOT_FOUND'
                ? '업비트 원화 마켓에 없는 코인이에요'
                : '가격을 불러오는 중이에요'}
          </p>
        </>
      )}
      {pair?.warning && (
        <p className="order-warn-line">유의 종목이에요 · 거래지원이 끝날 수 있어요</p>
      )}
      {cautions.length > 0 && <p className="order-warn-line">주의: {cautions.join(', ')}</p>}
    </div>
  );
}
