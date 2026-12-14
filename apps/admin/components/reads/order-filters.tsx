'use client';
import { useState } from 'react';
import type { OrderLookup } from '@pass/api-client';
import { Button } from '@pass/ds-web';
import { orderStatus, seoulDay } from '@/lib/read-labels';
import * as panel from '@/styles/panel.css';
import * as styles from '@/styles/reads.css';

type Props = { fixedUser?: string; disabled: boolean; onSearch: (lookup: OrderLookup) => void };
const text = [
  { key: 'userId', label: '회원 ID', className: styles.wide },
  { key: 'accountId', label: '계좌 ID', className: styles.wide },
  { key: 'symbol', label: '종목', className: styles.short },
] as const;

/**
 * 주문 찾기 조건. Without a member or an account the server needs a period of at most 31 days, so the dates start at the
 * last 7 days; on a member page the member is fixed and the dates start empty (all of that member's orders).
 */
export function OrderFilters({ fixedUser, disabled, onSearch }: Props) {
  const [draft, setDraft] = useState<OrderLookup>(fixedUser ? {} : { from: seoulDay(-6), to: seoulDay() });
  const set = (key: keyof OrderLookup) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setDraft((now) => ({ ...now, [key]: event.target.value.trim() || undefined }));
  return (
    <form
      className={styles.filters}
      onSubmit={(event) => {
        event.preventDefault();
        onSearch({ ...draft, userId: fixedUser ?? draft.userId });
      }}
    >
      {text
        .filter((field) => !(fixedUser && field.key === 'userId'))
        .map((field) => (
          <label key={field.key} className={panel.field}>
            {field.label}
            <input className={field.className} value={draft[field.key] ?? ''} onChange={set(field.key)} />
          </label>
        ))}
      <label className={panel.field}>
        상태
        <select className={styles.short} value={draft.status ?? ''} onChange={set('status')}>
          <option value="">전체</option>
          {Object.entries(orderStatus).map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label className={panel.field}>
        부터
        <input className={styles.short} type="date" value={draft.from ?? ''} onChange={set('from')} />
      </label>
      <label className={panel.field}>
        까지
        <input className={styles.short} type="date" value={draft.to ?? ''} onChange={set('to')} />
      </label>
      <Button type="submit" size="small" disabled={disabled}>
        찾기
      </Button>
    </form>
  );
}
