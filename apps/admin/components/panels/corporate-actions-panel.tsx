'use client';
import { Fragment } from 'react';
import { fetchCorporateActions, runCorporateActions } from '@pass/api-client';
import { useAdminData } from '@/lib/use-admin-data';
import { ActionForm } from '../action-form';
import { LoadState, when } from '../loaded';
import { CorporateActionItem } from './corporate-action-item';
import * as styles from '@/styles/panel.css';

const load = (signal: AbortSignal) => fetchCorporateActions({ signal });
const runResult: Record<string, string> = { OK: '정상', SKIPPED: '꺼짐', FAILED: '실패' };

/**
 * 권리 (07 D, 16단계): dividends and splits collected from DART·EDGAR. Values read from a filing's text reach users' accounts
 * only after 확인 (OTP); 보류 stops one before its next step. Sources without a key are shown as off, never called.
 */
export function CorporateActionsPanel() {
  const { state, reload } = useAdminData(load);
  return (
    <section className={styles.card} aria-label="권리 일정">
      <div className={styles.cardHead}>
        <h2 className={styles.cardTitle}>배당·분할</h2>
        <span className={styles.meta}>확인한 것만 계좌에 반영돼요</span>
      </div>
      <LoadState state={state}>
        {(data) => (
          <div className={styles.stack}>
            <dl className={styles.facts}>
              {(['DART', 'EDGAR'] as const).map((source) => {
                const run = data.runs.find((item) => item.source === source);
                return (
                  <Fragment key={source}>
                    <dt className={styles.term}>
                      {source === 'DART' ? 'DART (국내)' : 'EDGAR (미국)'}
                    </dt>
                    <dd className={styles.detail}>
                      <span
                        className={`${styles.dot} ${data.sources[source] ? styles.tone.good : styles.tone.idle}`}
                        aria-hidden="true"
                      />
                      {data.sources[source] ? '켜짐' : '꺼짐 · 키 없음'}
                      {run &&
                        ` · 마지막 수집 ${when(run.finishedAt)} ${runResult[run.result] ?? run.result}${run.errorCode ? ` (${run.errorCode})` : ''}`}
                    </dd>
                  </Fragment>
                );
              })}
            </dl>
            {data.actions.length === 0 ? (
              <p className={styles.empty}>모은 배당·분할이 없어요</p>
            ) : (
              data.actions.map((action) => (
                <CorporateActionItem key={action.id} action={action} reload={reload} />
              ))
            )}
          </div>
        )}
      </LoadState>
      <ActionForm
        label="지금 수집하고 반영"
        run={(reason) => runCorporateActions(reason)}
        describe={(answer) =>
          `새로 모음 ${answer.collected.reduce((sum, item) => sum + item.upserted, 0)}건 · 반영 ${answer.applied.length}건`
        }
        onDone={reload}
      />
    </section>
  );
}
