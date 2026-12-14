'use client';
import Link from 'next/link';
import { CalendarClock, Coins, Split } from 'lucide-react';
import { ListRow } from '@pass/ds-web';
import { useAccountRights } from '@/hooks/use-account-rights';
import { rightsText } from '@/lib/rights-text';

type Props = { accountId: string | null; limit?: number };

/**
 * 배당·분할 (09 4.2-2): what dividends and splits did to this account. Shown only when there is something; on home only
 * the newest few with a way to the full list on 주문 내역.
 */
export function RightsList({ accountId, limit }: Props) {
  const entries = useAccountRights(accountId);
  if (entries.length === 0) return null;
  const shown = limit ? entries.slice(0, limit) : entries;
  return (
    <section className="panel" aria-label="배당·분할">
      <div className="panel-head">
        <h2 className="section-title">배당·분할</h2>
        {limit && entries.length > limit && (
          <Link href="/orders" className="muted-note">
            모두 보기
          </Link>
        )}
      </div>
      <ul className="row-list">
        {shown.map((entry) => {
          const text = rightsText(entry);
          const Icon =
            entry.actionType === 'CASH_DIVIDEND' ? (text.done ? Coins : CalendarClock) : Split;
          return (
            <li key={entry.actionId}>
              <ListRow
                leading={
                  <span className={`icon-tile ${text.done ? 'done' : ''}`} aria-hidden="true">
                    <Icon />
                  </span>
                }
                title={`${entry.symbol} ${text.title}`}
                subtitle={text.detail}
                value={text.value}
                valueSub={new Date(entry.paidAt ?? entry.createdAt).toLocaleDateString('ko-KR')}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
