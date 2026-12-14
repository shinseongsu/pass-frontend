'use client';
import { fetchBrokers } from '@pass/api-client';
import { useAdminData } from '@/lib/use-admin-data';
import { LoadState } from '../loaded';
import * as styles from '@/styles/panel.css';

const load = (signal: AbortSignal) => fetchBrokers({ signal });
const names: Record<string, string> = {
  'broker-kis-server': '한국투자증권 (시세·모의계좌)',
  'broker-virtual-server': '가상 증권사 (사용자 가상계좌)',
  'broker-toss-server': '토스증권 (시세 대조)',
  'broker-upbit-server': '업비트 (코인 시세)',
  'broker-bithumb-server': '빗썸 (코인 시세)',
};

const statusName: Record<string, string> = { UP: '정상', DOWN: '멈춤', UNREACHABLE: '응답 없음' };

/** Each connection server answers its health; one that does not answer in 2 seconds shows as 응답 없음. */
export function BrokersPanel() {
  const { state } = useAdminData(load);
  return (
    <section className={styles.card} aria-label="연결 서버">
      <h2 className={styles.cardTitle}>연결 서버</h2>
      <LoadState state={state}>
        {(data) => (
          <table className={styles.table}>
            <tbody>
              {data.brokers.map((item) => {
                const up = item.status === 'UP';
                return (
                  <tr key={item.server}>
                    <td className={styles.td}>{names[item.server] ?? item.server}</td>
                    <td className={styles.td}>
                      <span className={`${styles.dot} ${up ? styles.tone.good : styles.tone.bad}`} aria-hidden />
                      {statusName[item.status] ?? item.status}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </LoadState>
    </section>
  );
}
