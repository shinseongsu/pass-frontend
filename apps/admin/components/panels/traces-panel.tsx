'use client';
import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { fetchLinks } from '@pass/api-client';
import { buttonClass } from '@pass/ds-web';
import { useAdminData } from '@/lib/use-admin-data';
import { hyperdxSearchUrl, traceQuery } from '@/lib/trace-search';
import { LoadState } from '../loaded';
import * as styles from '@/styles/panel.css';

const load = (signal: AbortSignal) => fetchLinks({ signal });

/**
 * 추적 (15단계): opens HyperDX on the same computer with every server's log lines of one trace ID (or of one order ID),
 * gateway to broker-virtual. The logs never pass through the admin server; HyperDX asks for its own login.
 */
export function TracesPanel() {
  const { state } = useAdminData(load);
  const [value, setValue] = useState('');
  const query = traceQuery(value);
  return (
    <section className={styles.card} aria-label="추적 찾기">
      <div className={styles.cardHead}>
        <h2 className={styles.cardTitle}>추적 찾기</h2>
        <span className={styles.meta}>최근 3일 · 서버 로그는 14일 보관</span>
      </div>
      <LoadState state={state}>
        {({ links }) =>
          links.hyperdx ? (
            <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
              <label className={styles.field}>
                추적 ID(32자) 또는 주문 ID
                <input
                  className={styles.reasonInput}
                  value={value}
                  onChange={(event) => setValue(event.target.value)}
                  spellCheck={false}
                  autoComplete="off"
                />
              </label>
              {query ? (
                <a
                  className={buttonClass('primary')}
                  href={hyperdxSearchUrl(links.hyperdx, query)}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {query.kind === 'trace' ? 'HyperDX에서 추적 보기' : 'HyperDX에서 주문 로그 보기'}{' '}
                  <ExternalLink aria-hidden size={14} />
                </a>
              ) : (
                <span className={styles.meta}>{value.trim() ? '추적 ID나 주문 ID 모양이 아니에요' : '값을 넣으면 열 수 있어요'}</span>
              )}
            </form>
          ) : (
            <p className={styles.empty}>HyperDX 주소가 설정되지 않았어요 (admin-server pass.admin.links.hyperdx)</p>
          )
        }
      </LoadState>
    </section>
  );
}
