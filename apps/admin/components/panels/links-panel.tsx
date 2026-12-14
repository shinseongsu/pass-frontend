'use client';
import { ExternalLink } from 'lucide-react';
import { fetchLinks } from '@pass/api-client';
import { useAdminData } from '@/lib/use-admin-data';
import { LoadState } from '../loaded';
import * as styles from '@/styles/panel.css';

const load = (signal: AbortSignal) => fetchLinks({ signal });
const names: Record<string, string> = {
  grafana: 'Grafana 대시보드',
  jaeger: 'Jaeger 추적',
  'temporal-ui': 'Temporal 작업',
  prometheus: 'Prometheus 지표',
  trino: 'Trino 분석 조회',
  airflow: 'Airflow 작업 일정',
  superset: 'Superset 통계 화면',
  hyperdx: 'HyperDX 서버 로그',
  flink: 'Flink 실시간 작업',
};

/** 운영 도구 링크 (02 6.3): server settings. They open only on the computer the tools run on. */
export function LinksPanel() {
  const { state } = useAdminData(load);
  return (
    <section className={styles.card} aria-label="운영 도구">
      <p className={styles.meta}>도구가 켜진 같은 컴퓨터에서만 열려요</p>
      <LoadState state={state}>
        {(data) => (
          <table className={styles.table}>
            <tbody>
              {Object.entries(data.links).map(([key, url]) => (
                <tr key={key}>
                  <td className={styles.td}>{names[key] ?? key}</td>
                  <td className={styles.td}>
                    <a href={url} target="_blank" rel="noreferrer noopener" className={styles.mono}>
                      {url} <ExternalLink aria-hidden size={14} />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </LoadState>
    </section>
  );
}
