'use client';
import type { AccountReset as ResetAnswer, VirtualAccount, VirtualTerms } from '@pass/api-client';
import { FormAlert } from '@/components/auth/fields';
import { EmptyState } from '@/components/illust/empty-state';
import { ResetRow } from './reset-row';

const order = ['DOMESTIC', 'OVERSEAS', 'CRYPTO'] as const;

type Props = {
  accounts: VirtualAccount[];
  terms: VirtualTerms;
  /** What the last reset did, shown in this card. */
  notice: string | null;
  onDone: (reset: ResetAnswer) => void;
};

/** 계좌 초기화 (B4): each market starts over on its own, once a day; stocks only after the market closes (coins C-15). */
export function AccountReset({ accounts, terms, notice, onDone }: Props) {
  const rows = order.flatMap((market) => accounts.filter((account) => account.market === market));
  if (rows.length === 0) return null;
  return (
    <section className="settings-card" aria-labelledby="reset-title">
      <h2 id="reset-title">계좌 초기화</h2>
      <p className="settings-note">
        시작 금액으로 다시 시작해요. 시장마다 하루 한 번 할 수 있고, 주식 계좌는 장이 끝난 뒤에 할
        수 있어요.
      </p>
      {notice && <EmptyState art="reset" title="새 회차로 시작했어요" compact />}
      <FormAlert info={notice} />
      <ul className="method-list">
        {rows.map((account) => (
          <ResetRow
            key={account.accountId}
            account={account}
            opening={terms.openingCash[account.market]}
            onDone={onDone}
          />
        ))}
      </ul>
    </section>
  );
}
