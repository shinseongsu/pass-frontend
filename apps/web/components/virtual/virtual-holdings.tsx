import Link from 'next/link';
import { ChevronRight, Clock3 } from 'lucide-react';
import { buttonClass, ListRow, SymbolMark } from '@pass/ds-web';
import { formatMoney, formatRate, qty, type Holding, type VirtualBalance } from '@pass/api-client';
import { EmptyState } from '@/components/illust/empty-state';

const stockPath = (h: Pick<Holding, 'exchange' | 'symbol'>) =>
  `/instruments/${encodeURIComponent(h.exchange)}/${encodeURIComponent(h.symbol)}`;
const toneOf = (value: string | null | undefined) =>
  value == null || Number(value) === 0
    ? null
    : Number(value) > 0
      ? ('up' as const)
      : ('down' as const);

/** D-1: prices only the owner may see. Said once above the list; each price itself is on the stock screen. */
export const OWNER_NOTE = '현재가는 내 계좌에만 보여요 · 종목을 누르면 현재가를 볼 수 있어요';
const noPrice = (h: Holding) => h.priceStatus === 'NO_QUOTE' || h.valuation == null;

/** One line per holding with its face; pressing it opens the stock screen, where the order is. */
export function VirtualHoldings({ balance }: { balance: VirtualBalance | null }) {
  const holdings = balance?.holdings ?? [];
  return (
    <section className="panel" aria-label="보유 종목">
      <h2 className="section-title">
        보유 종목{holdings.length > 0 && <span className="count"> {holdings.length}</span>}
      </h2>
      {holdings.length === 0 ? (
        <EmptyState art="holdings" title="아직 가진 종목이 없어요">
          <Link href="/instruments" className={buttonClass('subtle', 'medium')}>
            종목 찾아보기
          </Link>
        </EmptyState>
      ) : (
        <>
          {holdings.some((h) => h.priceStatus === 'OWNER_ONLY') && (
            <p className="muted-note">{OWNER_NOTE}</p>
          )}
          <ul className="row-list">
            {holdings.map((holding) => {
              const hidden = noPrice(holding);
              return (
                <li key={holding.id}>
                  <ListRow
                    as={Link}
                    href={stockPath(holding)}
                    leading={<SymbolMark name={holding.name} symbol={holding.symbol} />}
                    title={holding.name}
                    subtitle={`${qty(holding.quantity)}주 · 평균 ${formatMoney(holding.averagePrice, holding.currency)}`}
                    value={hidden ? '시세 없음' : formatMoney(holding.valuation, holding.currency)}
                    valueSub={
                      hidden
                        ? undefined
                        : `${formatMoney(holding.profit, holding.currency, true)} (${formatRate(holding.profitRate)})`
                    }
                    tone={toneOf(holding.profit)}
                  />
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}

/** Waiting orders in one line; the list and cancel live on 주문 내역. Nothing when none wait. */
export function PendingLine({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <Link href="/orders" className="panel pending-line">
      <span className="icon-tile" aria-hidden="true">
        <Clock3 />
      </span>
      <span className="pending-text">기다리는 주문 {count}건</span>
      <ChevronRight aria-hidden="true" className="pending-chevron" />
    </Link>
  );
}
