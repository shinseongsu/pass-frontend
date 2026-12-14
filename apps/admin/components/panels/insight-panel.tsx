'use client';
import { Fragment } from 'react';
import { fetchInsightSources, reindexInsight, runInsightSource, type InsightSource } from '@pass/api-client';
import { useAdminData } from '@/lib/use-admin-data';
import { ActionForm } from '../action-form';
import { LoadState, when } from '../loaded';
import * as styles from '@/styles/panel.css';

const load = (signal: AbortSignal) => fetchInsightSources({ signal });
const resultText: Record<string, string> = { OK: '정상', FAILED: '실패', SKIPPED: '꺼짐', OFF: '꺼둠', PAUSED: '오늘은 쉼', BUSY: '수집 중' };
const sourceName = (code: string) => (code === 'DART' ? 'DART (국내)' : 'EDGAR (미국)');

function state(source: InsightSource): { on: boolean; text: string } {
  if (!source.configured) return { on: false, text: source.code === 'DART' ? '꺼짐 · 키 없음' : '꺼짐 · User-Agent 없음' };
  if (!source.enabled) return { on: false, text: '꺼둠' };
  if (source.pausedUntil) return { on: false, text: `${source.pausedUntil}까지 쉼 · ${source.lastError ?? ''}` };
  return { on: true, text: '켜짐' };
}

/**
 * 공시 수집 (07 C6, 17단계): DART·EDGAR sources of insight-server, their last run, "지금 수집", and "다시 색인" (search and
 * graph made again from the stored filings). Public filings only; no user data here.
 */
export function InsightPanel() {
  const { state: data, reload } = useAdminData(load);
  return (
    <section className={styles.card} aria-label="공시 수집">
      <div className={styles.cardHead}>
        <h2 className={styles.cardTitle}>공시 수집</h2>
        <span className={styles.meta}>상장 종목의 공시를 모아 검색에 넣어요</span>
      </div>
      <LoadState state={data}>
        {({ sources }) => (
          <dl className={styles.facts}>
            {sources.map((source) => {
              const now = state(source);
              const run = source.lastRun;
              return (
                <Fragment key={source.code}>
                  <dt className={styles.term}>{sourceName(source.code)}</dt>
                  <dd className={styles.detail}>
                    <span className={`${styles.dot} ${now.on ? styles.tone.good : styles.tone.idle}`} aria-hidden="true" />
                    {now.text}
                    {run &&
                      ` · 마지막 수집 ${when(run.finishedAt)} ${resultText[run.result] ?? run.result} · 새 공시 ${run.inserted}건${run.errorCode ? ` (${run.errorCode})` : ''}`}
                  </dd>
                </Fragment>
              );
            })}
          </dl>
        )}
      </LoadState>
      {(['DART', 'EDGAR'] as const).map((code) => (
        <ActionForm
          key={code}
          label={`${code} 지금 수집`}
          run={(reason) => runInsightSource(code, reason)}
          describe={(answer) => `${resultText[answer.result] ?? answer.result} · 읽음 ${answer.fetched}건 · 새 공시 ${answer.inserted}건`}
          onDone={reload}
        />
      ))}
      <ActionForm
        label="다시 색인"
        run={(reason) => reindexInsight(reason)}
        describe={(answer) => `공시 ${answer.documents}건을 검색과 관계에 다시 넣었어요`}
      />
    </section>
  );
}
