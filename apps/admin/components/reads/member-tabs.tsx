'use client';
import { useCallback, useState } from 'react';
import { useAtomValue } from 'jotai';
import { fetchMemberAccounts } from '@pass/api-client';
import { Segmented } from '@pass/ds-web';
import { readReasonAtom } from '@/lib/read-reason';
import { useRead } from '@/lib/use-read';
import { LoadState } from '../loaded';
import { MemberAccounts } from './member-accounts';
import { MemberLedger } from './member-ledger';
import { OrdersBrowser } from './orders-browser';
import * as panel from '@/styles/panel.css';

type Tab = 'accounts' | 'orders' | 'ledger';
const tabs = [
  { id: 'accounts', label: '계좌' },
  { id: 'orders', label: '주문' },
  { id: 'ledger', label: '원장' },
] as const;

/**
 * The member's virtual accounts (read once, one audit line) feed the 계좌 and 원장 tabs; 주문 searches this member's orders.
 * Each tab keeps the same reason; switching tabs does not read the accounts again.
 */
export function MemberTabs({ userId }: { userId: string }) {
  const reason = useAtomValue(readReasonAtom);
  const [tab, setTab] = useState<Tab>('accounts');
  const load = useCallback((signal: AbortSignal) => fetchMemberAccounts(userId, reason, { signal }), [userId, reason]);
  const accounts = useRead(load);
  return (
    <>
      <Segmented label="회원 기록" items={tabs} value={tab} onChange={setTab} />
      {tab === 'orders' ? (
        <OrdersBrowser userId={userId} />
      ) : (
        <section className={panel.card} aria-label={tab === 'accounts' ? '가상계좌' : '원장'}>
          {accounts.status === 'idle' ? null : (
            <LoadState state={accounts}>
              {(data) =>
                tab === 'accounts' ? (
                  <MemberAccounts accounts={data.accounts} />
                ) : (
                  <MemberLedger userId={userId} accounts={data.accounts} />
                )
              }
            </LoadState>
          )}
        </section>
      )}
    </>
  );
}
