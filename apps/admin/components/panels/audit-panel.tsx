'use client';
import { fetchAudit } from '@pass/api-client';
import { useAdminData } from '@/lib/use-admin-data';
import { LoadState, short, when } from '../loaded';
import * as styles from '@/styles/panel.css';

const load = (signal: AbortSignal) => fetchAudit(100, '', { signal });
const resultName: Record<string, string> = {
  REQUESTED: '요청',
  SUCCEEDED: '성공',
  FAILED: '실패',
  REJECTED: '거절',
  UNKNOWN: '결과 모름',
};

/** 감사 기록 (02 4.2): newest first, two lines per action and one per customer lookup (조회, 02 6.3.1). Lines are never changed; the chain is checked daily. */
export function AuditPanel() {
  const { state } = useAdminData(load);
  return (
    <section className={styles.card} aria-label="감사 기록">
      <div className={styles.cardHead}>
        <h2 className={styles.cardTitle}>최근 100줄</h2>
        <span className={styles.meta}>고치거나 지울 수 없어요</span>
      </div>
      <LoadState state={state}>
        {(data) =>
          data.lines.length === 0 ? (
            <p className={styles.empty}>아직 기록이 없어요</p>
          ) : (
            <div className={styles.scroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th className={styles.th}>때</th>
                    <th className={styles.th}>조작</th>
                    <th className={styles.th}>대상</th>
                    <th className={styles.th}>결과</th>
                    <th className={styles.th}>사유</th>
                    <th className={styles.th}>운영자 · IP</th>
                  </tr>
                </thead>
                <tbody>
                  {data.lines.map((line) => (
                    <tr key={line.id}>
                      <td className={styles.td}>{when(line.occurredAt)}</td>
                      <td className={`${styles.td} ${styles.mono}`}>
                        {line.action}
                        {line.phase === 'READ' ? ' · 조회' : ''}
                        {line.stepUp ? ' · OTP' : ''}
                      </td>
                      <td className={`${styles.td} ${styles.mono}`}>{line.targetId ?? '—'}</td>
                      <td className={styles.td}>
                        {resultName[line.result] ?? line.result}
                        {line.errorCode ? ` · ${line.errorCode}` : ''}
                      </td>
                      <td className={styles.td}>{line.reason ?? '—'}</td>
                      <td className={`${styles.td} ${styles.mono}`}>
                        …{short(line.actorOperatorId)} · {line.clientIpMasked}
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
