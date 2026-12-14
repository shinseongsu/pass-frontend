'use client';
import { useAtom } from 'jotai';
import { Segmented } from '@pass/ds-web';
import { virtualMarketAtom } from '@pass/state';
import { FormAlert } from '@/components/auth/fields';
import { EmptyState } from '@/components/illust/empty-state';
import { AppShell } from '@/components/layout/app-shell';
import { useVirtualAccount } from '@/hooks/use-virtual-account';
import { useVirtualDaily } from '@/hooks/use-virtual-daily';
import { openStatuses } from '@/lib/order-text';
import { RightsList } from '@/components/orders/rights-list';
import { AssetMix } from './asset-mix';
import { VirtualSummary } from './virtual-summary';
import { PendingLine, VirtualHoldings } from './virtual-holdings';

// Only a problem with the live account feed is worth a word; a healthy connection stays silent.
const liveText: Partial<Record<string, string>> = {
  STALE: '계좌 정보가 늦게 들어오고 있어요',
  retrying: '계좌 정보를 다시 연결하는 중이에요',
};

export const markets = [
  { id: 'DOMESTIC', label: '국내' },
  { id: 'OVERSEAS', label: '미국' },
] as const;

/**
 * Home: 내 돈 지금 얼마예요? Totals and returns for one market, what the money is made of, waiting orders in one line,
 * holdings. Orders are placed on the stock screen, the order list is on 주문 내역 and the history on 수익 기록 (A3).
 */
export function VirtualView() {
  const [market, setMarket] = useAtom(virtualMarketAtom);
  const { overview, accountId, balance, orders, error, loading, live } = useVirtualAccount();
  const { closes } = useVirtualDaily(accountId);
  const notice = liveText[live];
  const waiting = orders.filter((order) => openStatuses.has(order.status)).length;
  const currency = market === 'DOMESTIC' ? 'KRW' : 'USD';
  const head = (
    <div className="account-heading">
      <Segmented label="시장" items={markets} value={market} onChange={setMarket} />
      {notice && (
        <span className="muted-note" role="status">
          {notice}
        </span>
      )}
    </div>
  );
  return (
    <AppShell>
      <h1 className="sr-only">홈</h1>
      <FormAlert error={error} />
      {overview && overview.accounts.length === 0 && (
        <section className="panel">
          <EmptyState art="welcome" title="아직 가상계좌가 없어요 · 잠시 뒤 다시 열어 주세요" />
        </section>
      )}
      <div className="two-col">
        <div className="col">
          <VirtualSummary
            balance={balance}
            terms={overview?.terms ?? null}
            closes={closes}
            market={market}
            loading={loading}
            round={overview?.accounts.find((item) => item.market === market)?.generation}
            head={head}
          />
          <VirtualHoldings balance={balance} />
        </div>
        <div className="col">
          <PendingLine count={waiting} />
          <AssetMix balance={balance} currency={currency} />
          <RightsList accountId={accountId} limit={3} />
        </div>
      </div>
    </AppShell>
  );
}
