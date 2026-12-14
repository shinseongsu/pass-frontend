'use client';
import { fetchQuoteHealth } from '@pass/api-client';
import { useAdminData } from '@/lib/use-admin-data';
import { LoadState, when } from '../loaded';
import * as styles from '@/styles/panel.css';

const load = (signal: AbortSignal) => fetchQuoteHealth({ signal });
const stateName = { OK: '정상', DEGRADED: '일부 지연', DOWN: '멈춤' } as const;
// Each connection's own words, the same as the brokers table (UP → 정상); an unknown value shows as it is.
const feedStatus: Record<string, string> = { UP: '정상', DEGRADED: '불안정', DOWN: '멈춤', UNKNOWN: '소식 없음' };
const marketName: Record<string, string> = { DOMESTIC: '국내', OVERSEAS: '미국', CRYPTO: '코인' };

/** 시세 상태 (04 6.2, 결정 B9): the whole feed's state as users see it on their screens, and each feed behind it. */
export function MarketPanel() {
  const { state } = useAdminData(load);
  return (
    <section className={styles.card} aria-label="시세 상태">
      <LoadState state={state}>
        {(health) => (
          <>
            <div className={styles.cardHead}>
              <p className={styles.big}>
                <span className={`${styles.dot} ${health.state === 'OK' ? styles.tone.good : styles.tone.bad}`} aria-hidden />
                {stateName[health.state]}
              </p>
              <span className={styles.meta}>확인 {when(health.checkedAt)}</span>
            </div>
            {(health.feeds ?? []).length === 0 ? (
              <p className={styles.empty}>아직 받은 연결 상태가 없어요</p>
            ) : (
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th className={styles.th}>시장</th>
                    <th className={styles.th}>연결</th>
                    <th className={styles.th}>상태</th>
                    <th className={styles.th}>그때부터</th>
                  </tr>
                </thead>
                <tbody>
                  {(health.feeds ?? []).map((feed) => (
                    <tr key={`${feed.market}/${feed.broker}/${feed.component}`}>
                      <td className={styles.td}>{marketName[feed.market] ?? feed.market}</td>
                      <td className={styles.td}>
                        {feed.broker} · {feed.component}
                      </td>
                      <td className={styles.td}>{feedStatus[feed.status] ?? feed.status}</td>
                      <td className={styles.td}>{when(feed.since)}</td>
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
