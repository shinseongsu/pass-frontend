'use client';
import { useCallback, useState } from 'react';
import { useAtomValue } from 'jotai';
import { fetchMemberLedger, formatMoney, qty, type LedgerQuery, type MemberAccount } from '@pass/api-client';
import { readReasonAtom } from '@/lib/read-reason';
import { ledgerGroups, ledgerType, marketName } from '@/lib/read-labels';
import { short, when } from '../loaded';
import { Pages } from './pages';
import * as panel from '@/styles/panel.css';
import * as styles from '@/styles/reads.css';

/**
 * 원장 내역 (02 6.3.1): one account's ledger lines newest first, 100 per page — 입출금, 체결, 수수료·세금, 배당·분할 and the
 * holds of open orders. broker-virtual answers only when the account belongs to this member.
 */
export function MemberLedger({ userId, accounts }: { userId: string; accounts: MemberAccount[] }) {
  const reason = useAtomValue(readReasonAtom);
  const [accountId, setAccountId] = useState(accounts[0]?.accountId ?? '');
  const [filter, setFilter] = useState<LedgerQuery>({});
  const account = accounts.find((item) => item.accountId === accountId);
  const load = useCallback(
    (cursor: string | null, signal: AbortSignal) =>
      fetchMemberLedger(userId, accountId, reason, { ...filter, cursor }, { signal }),
    [userId, accountId, reason, filter],
  );
  if (!account) return <p className={panel.empty}>원장을 볼 계좌가 없어요</p>;
  const set = (key: keyof LedgerQuery) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFilter((now) => ({ ...now, [key]: event.target.value || undefined }));
  return (
    <>
      <div className={styles.filters}>
        <label className={panel.field}>
          계좌
          <select className={styles.medium} value={accountId} onChange={(event) => setAccountId(event.target.value)}>
            {accounts.map((item) => (
              <option key={item.accountId} value={item.accountId}>
                {marketName[item.market] ?? item.market} {item.generation}회차{item.closeReason ? ' (초기화됨)' : ''}
              </option>
            ))}
          </select>
        </label>
        <label className={panel.field}>
          종류
          <select className={styles.short} value={filter.type ?? ''} onChange={set('type')}>
            {ledgerGroups.map((group) => (
              <option key={group.id} value={group.id}>
                {group.label}
              </option>
            ))}
          </select>
        </label>
        <label className={panel.field}>
          부터
          <input className={styles.short} type="date" value={filter.from ?? ''} onChange={set('from')} />
        </label>
        <label className={panel.field}>
          까지
          <input className={styles.short} type="date" value={filter.to ?? ''} onChange={set('to')} />
        </label>
      </div>
      <div className={panel.scroll}>
        <table className={panel.table}>
          <thead>
            <tr>
              <th className={panel.th}>때</th>
              <th className={panel.th}>종류</th>
              <th className={panel.th}>종목 · 수량</th>
              <th className={panel.thNum}>현금 변화</th>
              <th className={panel.thNum}>뒤 현금</th>
              <th className={panel.th}>주문</th>
            </tr>
          </thead>
          <Pages
            key={`${accountId}-${JSON.stringify(filter)}-${reason}`}
            load={load}
            columns={6}
            count={(data) => data.lines.length}
            empty="이 조건의 원장 줄이 없어요"
            rows={(data) =>
              data.lines.map((line) => (
                <tr key={line.entryId}>
                  <td className={panel.td}>{when(line.occurredAt)}</td>
                  <td className={panel.td}>{ledgerType[line.entryType] ?? line.entryType}</td>
                  <td className={panel.td}>
                    {line.symbol ?? '—'}
                    {line.quantityDelta ? ` · ${qty(line.quantityDelta)}` : ''}
                  </td>
                  <td className={panel.num}>{formatMoney(line.cashDelta, data.currency, true)}</td>
                  <td className={panel.num}>{formatMoney(line.cashAfter, data.currency)}</td>
                  <td className={`${panel.td} ${panel.mono}`}>{line.orderId ? `…${short(line.orderId)}` : '—'}</td>
                </tr>
              ))
            }
          />
        </table>
      </div>
    </>
  );
}
