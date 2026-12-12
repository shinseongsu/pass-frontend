'use client';
import { useAtom } from 'jotai';
import { coinSymbolAtom } from '@pass/state';
import { FormAlert } from '@/components/auth/fields';
import { AppShell } from '@/components/layout/app-shell';
import { useCoinAccount } from '@/hooks/use-coin-account';
import { useCoinPairs, useCoinQuote } from '@/hooks/use-coin-market';
import { CoinHoldings, CoinOrders } from './coin-holdings';
import { CoinOrderForm } from './coin-order-form';
import { CoinPicker } from './coin-picker';
import { CoinQuoteLine } from './coin-quote-line';
import { CoinSummary } from './coin-summary';

/**
 * 코인: the coin account (19-d), one coin's price, the order form, then what I hold and what is waiting. Coins trade
 * around the clock on Upbit's KRW market; one line at the end says why no tax is counted (C-12).
 */
export function CoinView() {
  const [symbol, setSymbol] = useAtom(coinSymbolAtom);
  const account = useCoinAccount();
  const pairs = useCoinPairs();
  const quote = useCoinQuote(symbol);
  const pair = pairs.value?.find((item) => item.symbol === symbol) ?? null;
  const holding = account.balance?.holdings.find((item) => item.symbol === symbol) ?? null;
  return (
    <AppShell>
      <h1 className="sr-only">코인</h1>
      <FormAlert error={account.error} />
      <div className="two-col">
        <div className="col">
          <CoinSummary
            balance={account.balance}
            terms={account.terms}
            loading={account.loading}
            round={account.round}
          />
          <CoinHoldings balance={account.balance} onPick={setSymbol} />
          <CoinOrders orders={account.orders} />
          <p className="muted-note coin-tax">
            가상자산 소득 과세는 2029-01-01 시행 예정이라 세금을 계산하지 않아요
          </p>
        </div>
        <section className="panel coin-trade" aria-label="코인 주문">
          <CoinPicker symbol={symbol} pairs={pairs} onPick={setSymbol} />
          <CoinQuoteLine
            symbol={symbol}
            quote={quote}
            pair={pair}
            ownPrice={holding?.priceStatus === 'OWNER_ONLY' ? holding.currentPrice : null}
          />
          <CoinOrderForm
            key={symbol}
            accountId={account.accountId}
            symbol={symbol}
            price={quote.value?.price ?? holding?.currentPrice ?? null}
            cash={account.balance?.summary.cash ?? null}
            held={holding?.availableQuantity ?? null}
            pair={pair}
          />
        </section>
      </div>
    </AppShell>
  );
}
