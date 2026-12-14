'use client';
import { fetchAdminStrategyRuns } from '@pass/api-client';
import { useAdminData } from '@/lib/use-admin-data';
import { LoadState, short, when } from '../loaded';
import * as styles from '@/styles/panel.css';

const load = (signal: AbortSignal) => fetchAdminStrategyRuns({ signal });
const kind = { BUY: '매수', SELL: '매도', SKIP: '건너뜀' } as const;

/** 최근 전략 판단 (07 A4 signal_log): what each strategy decided and what became of the order, newest 100. */
export function StrategyRunsPanel() {
  const { state } = useAdminData(load);
  return (
    <section className={styles.card} aria-label="최근 전략 판단">
      <div className={styles.cardHead}>
        <h2 className={styles.cardTitle}>최근 전략 판단</h2>
        <span className={styles.meta}>최근 100건 · 주문 결과는 체결 이벤트로 바뀌어요</span>
      </div>
      <LoadState state={state}>
        {(data) =>
          data.runs.length === 0 ? (
            <p className={styles.empty}>아직 판단한 기록이 없어요</p>
          ) : (
            <div className={styles.scroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th className={styles.th}>때</th>
                    <th className={styles.th}>전략</th>
                    <th className={styles.th}>판단 · 이유</th>
                    <th className={styles.th}>주문 결과</th>
                    <th className={styles.th}>사용자</th>
                  </tr>
                </thead>
                <tbody>
                  {data.runs.map((run) => (
                    <tr key={run.id}>
                      <td className={styles.td}>{when(run.createdAt)}</td>
                      <td className={styles.td}>{run.strategyName ?? '지운 전략'}</td>
                      <td className={styles.td}>
                        {kind[run.kind]} · {run.reason}
                      </td>
                      <td className={styles.td}>
                        {run.orderResult ?? '—'}
                        {run.rejectCode && <div className={styles.meta}>{run.rejectCode}</div>}
                      </td>
                      <td className={styles.td}>
                        <span className={styles.mono}>…{short(run.userId ?? '')}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
      </LoadState>
    </section>
  );
}
