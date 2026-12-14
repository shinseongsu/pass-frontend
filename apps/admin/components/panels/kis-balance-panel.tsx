'use client';
import { useCallback, useState } from 'react';
import { fetchKisBalance, formatMoney } from '@pass/api-client';
import { Segmented } from '@pass/ds-web';
import { useAdminData } from '@/lib/use-admin-data';
import { LoadState, when } from '../loaded';
import * as styles from '@/styles/panel.css';

type Env = 'kr-demo' | 'us-demo';
const envs = [
  { id: 'kr-demo' as Env, label: '국내 모의' },
  { id: 'us-demo' as Env, label: '미국 모의' },
];

/**
 * 서버 `.env`의 KIS 모의계좌 잔고 (02 6.3). The same balance the key owner sees at the user screen `/broker`, kept there
 * until that decision (아키텍처 J-1). No account number reaches the browser.
 */
export function KisBalancePanel() {
  const [env, setEnv] = useState<Env>('kr-demo');
  const load = useCallback((signal: AbortSignal) => fetchKisBalance(env, { signal }), [env]);
  const { state } = useAdminData(load);
  return (
    <section className={styles.card} aria-label="KIS 모의계좌 잔고">
      <div className={styles.cardHead}>
        <h2 className={styles.cardTitle}>KIS 모의계좌 잔고</h2>
        <Segmented label="모의계좌" items={envs} value={env} onChange={setEnv} />
      </div>
      <LoadState state={state}>
        {(balance) => (
          <>
            <dl className={styles.facts}>
              <dt className={styles.term}>총자산</dt>
              <dd className={styles.detail}>{formatMoney(balance.summary.totalAssets, balance.currency)}</dd>
              <dt className={styles.term}>예수금</dt>
              <dd className={styles.detail}>{formatMoney(balance.summary.cash, balance.currency)}</dd>
              <dt className={styles.term}>평가손익</dt>
              <dd className={styles.detail}>{formatMoney(balance.summary.profit, balance.currency, true)}</dd>
              <dt className={styles.term}>기준 시각</dt>
              <dd className={styles.detail}>{when(balance.asOf)}</dd>
            </dl>
            {balance.holdings.length === 0 ? (
              <p className={styles.empty}>보유 종목이 없어요</p>
            ) : (
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th className={styles.th}>종목</th>
                    <th className={styles.thNum}>수량</th>
                    <th className={styles.thNum}>평가금액</th>
                    <th className={styles.thNum}>손익</th>
                  </tr>
                </thead>
                <tbody>
                  {balance.holdings.map((item) => (
                    <tr key={item.symbol}>
                      <td className={styles.td}>
                        {item.name} <span className={styles.meta}>{item.symbol}</span>
                      </td>
                      <td className={styles.num}>{item.quantity}</td>
                      <td className={styles.num}>{formatMoney(item.valuation, balance.currency)}</td>
                      <td className={styles.num}>{formatMoney(item.profit, balance.currency, true)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}
      </LoadState>
    </section>
  );
}
