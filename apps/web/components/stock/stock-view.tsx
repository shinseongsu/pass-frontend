'use client';
import { useEffect, useState } from 'react';
import { useSetAtom } from 'jotai';
import { X } from 'lucide-react';
import { Button } from '@pass/ds-web';
import { feeFor, fetchInstrument, type InstrumentDetail } from '@pass/api-client';
import { virtualMarketAtom } from '@pass/state';
import { AppShell } from '@/components/layout/app-shell';
import { OrderSheet } from '@/components/order/order-sheet';
import type { OrderContext } from '@/components/order/order-context';
import { useMarketTime } from '@/hooks/use-market-time';
import { useRiskLimits } from '@/hooks/use-risk-limits';
import { useStockQuote } from '@/hooks/use-stock-quote';
import { useVirtualAccount } from '@/hooks/use-virtual-account';
import { when } from '@/lib/market-time';
import { DayRange } from './day-range';
import { MyHolding } from './my-holding';
import { StockDetails } from './stock-details';
import { StockDisclosures } from './stock-disclosures';
import { lateNote, StockHead } from './stock-head';

type Props = { exchange: string; symbol: string };
const num = (value: string | null | undefined) => (value == null ? null : Number(value));

/**
 * 지금 얼마고, 내 건 얼마예요? The price and the session line, my holding, folded details, and the order sheet beside
 * them (below on a phone). The order is locked only for a halted instrument or a closed market, with the reason.
 */
export function StockView({ exchange, symbol }: Props) {
  const [detail, setDetail] = useState<InstrumentDetail | null>(null);
  const market = exchange === 'KRX' ? 'DOMESTIC' : 'OVERSEAS';
  const currency = market === 'DOMESTIC' ? 'KRW' : 'USD';
  const setMarket = useSetAtom(virtualMarketAtom);
  const [side, setSide] = useState<'BUY' | 'SELL'>('BUY');
  // Phones: the order is a sheet opened from the bottom bar. Wide screens always show it beside the price.
  const [sheet, setSheet] = useState(false);
  const open = (value: 'BUY' | 'SELL') => {
    setSide(value);
    setSheet(true);
  };

  useEffect(() => setMarket(market), [market, setMarket]);
  useEffect(() => {
    const controller = new AbortController();
    void fetchInstrument(exchange, symbol, { signal: controller.signal }).then((answer) => {
      if (!controller.signal.aborted) setDetail(answer.ok ? answer.data : null);
    });
    return () => controller.abort();
  }, [exchange, symbol]);

  const account = useVirtualAccount();
  const { quote, error } = useStockQuote(market, exchange, symbol);
  const { time, line } = useMarketTime(market);
  const limits = useRiskLimits(market, account.accountId);
  const holding = account.balance?.holdings.find((h) => h.symbol === symbol);
  const name = detail?.instrument.nameKo ?? holding?.name ?? symbol;
  const ctx: OrderContext = {
    accountId: account.accountId,
    market,
    currency,
    symbol,
    exchange,
    name,
    price: num(quote?.price),
    priceNote: lateNote(quote),
    bands: detail?.tickBands ?? [],
    cash: num(account.balance?.summary.cash),
    available: num(holding?.availableQuantity) ?? 0,
    // B5: an ETF·ETN sale pays no sell tax in the domestic account.
    fee: feeFor(account.overview?.terms, market, detail?.instrument.type),
    bufferRate: Number(account.overview?.terms.marketOrderBufferRate ?? 0.05),
    limits,
  };
  const locked = detail?.instrument.tradingHalted
    ? '거래가 멈춘 종목이에요 · 거래가 다시 열리면 주문할 수 있어요'
    : time?.open === false
      ? `장이 끝났어요 · ${time.nextOpenAt ? `${when(time.nextOpenAt)}부터` : '정규장이 열리면'} 주문할 수 있어요`
      : null;

  return (
    <AppShell>
      <div className="stock-layout">
        <div className="stock-main">
          <StockHead name={name} symbol={symbol} exchange={exchange} quote={quote} failed={error !== null} marketLine={line} />
          <DayRange quote={quote?.rest ?? null} price={ctx.price} currency={currency} />
          <MyHolding holding={holding} />
          <StockDetails detail={detail} quote={quote?.rest ?? null} currency={currency} />
          <StockDisclosures market={market} symbol={symbol} />
        </div>
        <button type="button" className="sheet-backdrop" data-open={sheet} aria-hidden="true" tabIndex={-1}
          onClick={() => setSheet(false)} />
        <aside className="stock-side" data-open={sheet}>
          <button type="button" className="icon-button order-close" aria-label="주문 닫기" onClick={() => setSheet(false)}>
            <X />
          </button>
          {locked ? (
            <section className="order-sheet" aria-label="주문">
              <p className="order-locked">{locked}</p>
            </section>
          ) : (
            <OrderSheet key={`${symbol}-${side}`} ctx={ctx} side={side} onSide={setSide} />
          )}
        </aside>
      </div>
      <div className="trade-bar" aria-label="주문 열기">
        <Button variant="sell" size="large" onClick={() => open('SELL')}>매도</Button>
        <Button variant="buy" size="large" onClick={() => open('BUY')}>매수</Button>
      </div>
    </AppShell>
  );
}
