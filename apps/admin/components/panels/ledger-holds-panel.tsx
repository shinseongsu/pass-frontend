'use client';
import { useState } from 'react';
import { fetchLedgerHolds, releaseHold, runLedgerCheck, type LedgerHold } from '@pass/api-client';
import { useAdminData } from '@/lib/use-admin-data';
import { ActionForm } from '../action-form';
import { LoadState, short, when } from '../loaded';
import * as styles from '@/styles/panel.css';

const load = (signal: AbortSignal) => fetchLedgerHolds({ signal });
const markets = ['DOMESTIC', 'OVERSEAS', 'CRYPTO'] as const;
const marketName: Record<string, string> = { DOMESTIC: '국내', OVERSEAS: '미국', CRYPTO: '코인' };

/**
 * 원장 대사 보류 (09 9장). A difference stops that account's new orders; nothing fixes it automatically. Lifting needs the
 * OTP, and the server checks the ledger again first — if it still differs, the hold stays.
 */
export function LedgerHoldsPanel() {
  const { state, reload } = useAdminData(load);
  const [market, setMarket] = useState<(typeof markets)[number]>('DOMESTIC');
  return (
    <section className={styles.card} aria-label="원장 대사">
      <div className={styles.cardHead}>
        <h2 className={styles.cardTitle}>원장 대사 보류</h2>
        <span className={styles.meta}>잔고와 원장 합계가 다르면 그 계좌의 새 주문이 멈춰요</span>
      </div>
      <LoadState state={state}>
        {(data) =>
          data.holds.length === 0 ? (
            <p className={styles.empty}>멈춘 계좌가 없어요</p>
          ) : (
            <div className={styles.stack}>
              {data.holds.map((hold) => (
                <Hold key={hold.accountId} hold={hold} reload={reload} />
              ))}
            </div>
          )
        }
      </LoadState>
      <div className={styles.form}>
        <label className={styles.field}>
          지금 대사할 시장
          <select
            className={styles.input}
            value={market}
            onChange={(event) => setMarket(event.target.value as (typeof markets)[number])}
          >
            {markets.map((item) => (
              <option key={item} value={item}>
                {marketName[item]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <ActionForm
        label="대사 실행"
        run={(reason) => runLedgerCheck(market, reason)}
        describe={(run) =>
          `${marketName[market]} ${run.checked}계좌 확인 · 차이 ${run.mismatched}개`
        }
        onDone={reload}
      />
    </section>
  );
}

function Hold({ hold, reload }: { hold: LedgerHold; reload: () => void }) {
  return (
    <div>
      <dl className={styles.facts}>
        <dt className={styles.term}>계좌</dt>
        <dd className={`${styles.detail} ${styles.mono}`}>{hold.accountId}</dd>
        <dt className={styles.term}>시장 · 사용자</dt>
        <dd className={styles.detail}>
          {marketName[hold.market] ?? hold.market} · …{short(hold.userId)}
        </dd>
        <dt className={styles.term}>다른 항목</dt>
        <dd className={styles.detail}>{hold.differences.join(', ') || '—'}</dd>
        <dt className={styles.term}>마지막 차이</dt>
        <dd className={styles.detail}>{when(hold.checkedAt)}</dd>
      </dl>
      <ActionForm
        label="보류 풀기"
        otp
        run={(reason, otp) => releaseHold(hold.accountId, reason, otp)}
        onDone={reload}
      />
    </div>
  );
}
