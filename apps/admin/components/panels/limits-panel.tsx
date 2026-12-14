'use client';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { changeLimit, fetchLimits, formatMoney, type LimitTable } from '@pass/api-client';
import { useAdminData } from '@/lib/use-admin-data';
import { ActionForm } from '../action-form';
import { LoadState, when } from '../loaded';
import { limitLabel } from './limit-labels';
import { FilterNote } from '../reads/filter-note';
import * as styles from '@/styles/panel.css';

const load = (signal: AbortSignal) => fetchLimits({ signal });
const marketName: Record<string, string> = { DOMESTIC: '국내', OVERSEAS: '미국', CRYPTO: '코인' };

/**
 * 한도 (02 6.3): settings per market, then operator overrides (GLOBAL → MARKET → USER, the narrowest wins). Every change
 * needs the OTP again. An empty value turns that override off so the setting applies again.
 */
export function LimitsPanel() {
  const { state, reload } = useAdminData(load);
  return (
    <LoadState state={state}>
      {(table) => (
        <div className={styles.stack}>
          <Overrides table={table} />
          <ChangeCard table={table} reload={reload} />
          <Defaults table={table} />
        </div>
      )}
    </LoadState>
  );
}

function Overrides({ table }: { table: LimitTable }) {
  // From a member page (`?scope=USER:<id>`, 02 6.3.1): only that member's overrides.
  const scope = useSearchParams().get('scope');
  const rows = table.overrides.filter((row) => !scope || row.scope === scope);
  return (
    <section className={styles.card} aria-label="덮어쓴 한도">
      <h2 className={styles.cardTitle}>덮어쓴 한도</h2>
      {scope && <FilterNote text={`${scope}만 보는 중`} href="/limits" />}
      {rows.length === 0 ? (
        <p className={styles.empty}>덮어쓴 한도가 없어요. 모두 기본값으로 검사해요</p>
      ) : (
        <div className={styles.scroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>범위</th>
                <th className={styles.th}>한도</th>
                <th className={styles.thNum}>값</th>
                <th className={styles.th}>상태</th>
                <th className={styles.th}>바뀐 때</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={`${row.scope}/${row.limitKey}`}>
                  <td className={`${styles.td} ${styles.mono}`}>{row.scope}</td>
                  <td className={styles.td}>{limitLabel(row.limitKey)}</td>
                  <td className={styles.num}>{row.value}</td>
                  <td className={styles.td}>{row.enabled ? '적용 중' : '꺼짐'}</td>
                  <td className={styles.td}>{when(row.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function ChangeCard({ table, reload }: { table: LimitTable; reload: () => void }) {
  const [scope, setScope] = useState('GLOBAL');
  const [limitKey, setLimitKey] = useState(table.keys[0] ?? '');
  const [value, setValue] = useState('');
  return (
    <section className={styles.card} aria-label="한도 바꾸기">
      <h2 className={styles.cardTitle}>한도 바꾸기</h2>
      <div className={styles.form}>
        <label className={styles.field}>
          범위
          <input className={styles.input} value={scope} onChange={(event) => setScope(event.target.value.trim())} />
        </label>
        <label className={styles.field}>
          한도
          <select className={styles.input} value={limitKey} onChange={(event) => setLimitKey(event.target.value)}>
            {table.keys.map((key) => (
              <option key={key} value={key}>
                {limitLabel(key)}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.field}>
          새 값 (비우면 덮어쓰기 끔)
          <input className={styles.input} inputMode="decimal" value={value} onChange={(event) => setValue(event.target.value)} />
        </label>
      </div>
      <p className={styles.meta}>범위는 GLOBAL, MARKET:DOMESTIC·OVERSEAS·CRYPTO, USER:사용자 ID 중 하나예요</p>
      <ActionForm
        label="바꾸기"
        otp
        run={(reason, otp) => changeLimit({ scope, limitKey, value: value.trim() || null, reason, otp })}
        onDone={reload}
      />
    </section>
  );
}

function Defaults({ table }: { table: LimitTable }) {
  return (
    <section className={styles.card} aria-label="시장별 기본값">
      <div className={styles.cardHead}>
        <h2 className={styles.cardTitle}>시장별 기본값</h2>
        {table.provisional && <span className={styles.meta}>임시값 · 서버 설정</span>}
      </div>
      <dl className={styles.facts}>
        {Object.entries(table.defaults).map(([market, limits]) => (
          <div key={market} style={{ display: 'contents' }}>
            <dt className={styles.term}>{marketName[market] ?? market}</dt>
            <dd className={styles.detail}>
              1회 {formatMoney(String(limits.maxOrderAmountKrw), 'KRW')} · 하루 {String(limits.maxDailyOrderCount)}건 · 하루
              매수 {formatMoney(String(limits.maxDailyBuyAmountKrw), 'KRW')}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
