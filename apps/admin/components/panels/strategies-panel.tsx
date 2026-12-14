'use client';
import { useSearchParams } from 'next/navigation';
import { adminDisableStrategy, fetchAdminStrategies, type Strategy } from '@pass/api-client';
import { useAdminData } from '@/lib/use-admin-data';
import { ActionForm } from '../action-form';
import { LoadState, short, when } from '../loaded';
import { FilterNote } from '../reads/filter-note';
import * as styles from '@/styles/panel.css';

const load = (signal: AbortSignal) => fetchAdminStrategies({ signal });
const kind = { PRICE_CONDITION: '가격 조건', REGULAR_BUY: '정기 매수', RULE: '규칙' } as const;
const market = { DOMESTIC: '국내', OVERSEAS: '미국', CRYPTO: '코인' } as const;
const stop: Record<string, string> = {
  USER: '사용자가 끔', LIMIT_REACHED: '주문 한도', RUNAWAY: '1분 주문 과다', OPERATOR: '운영자가 끔', EXPIRED: '기한 지남', DONE: '조건 주문 끝남',
  REJECTED: '주문 거절로 끝남', WITHDRAWN: '탈퇴',
};

/**
 * 전략 (07 A6 관리자): every user's strategies, newest first. Turning one off needs only a reason (it lowers risk) and leaves
 * two audit lines. Stopping every strategy at once is 긴급 조치 → `STRATEGIES` scope, so it is not repeated here.
 */
export function StrategiesPanel() {
  const { state, reload } = useAdminData(load);
  // From a member page (`?user=<id>`, 02 6.3.1): only that member's strategies.
  const user = useSearchParams().get('user');
  const mine = (list: Strategy[]) => list.filter((item) => !user || item.userId === user);
  return (
    <section className={styles.card} aria-label="사용자 전략">
      <div className={styles.cardHead}>
        <h2 className={styles.cardTitle}>사용자 전략</h2>
        <span className={styles.meta}>모두 멈추기는 긴급 조치의 전략 범위로 해요</span>
      </div>
      {user && <FilterNote text={`회원 …${short(user)}의 전략만 보는 중`} href="/strategies" />}
      <LoadState state={state}>
        {(data) =>
          mine(data.strategies).length === 0 ? (
            <p className={styles.empty}>만든 전략이 없어요</p>
          ) : (
            <div className={styles.scroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th className={styles.th}>이름 · 종류</th>
                    <th className={styles.th}>종목</th>
                    <th className={styles.th}>상태</th>
                    <th className={styles.thNum}>오늘 주문</th>
                    <th className={styles.th}>사용자 · 만든 때</th>
                    <th className={styles.th}>끄기</th>
                  </tr>
                </thead>
                <tbody>
                  {mine(data.strategies).map((item) => (
                    <Row key={item.id} item={item} reload={reload} />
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

function Row({ item, reload }: { item: Strategy; reload: () => void }) {
  return (
    <tr>
      <td className={styles.td}>
        {item.name}
        <div className={styles.meta}>{kind[item.kind]}</div>
      </td>
      <td className={styles.td}>
        {item.symbol}
        <div className={styles.meta}>{market[item.market]}</div>
      </td>
      <td className={styles.td}>
        <span className={`${styles.dot} ${item.enabled ? styles.tone.good : styles.tone.idle}`} aria-hidden="true" />
        {item.enabled ? '켜짐' : `꺼짐${item.stopReason ? ` · ${stop[item.stopReason] ?? item.stopReason}` : ''}`}
      </td>
      <td className={styles.num}>{item.ordersToday}</td>
      <td className={styles.td}>
        <span className={styles.mono}>…{short(item.userId ?? '')}</span>
        <div className={styles.meta}>{when(item.createdAt)}</div>
      </td>
      <td className={styles.td}>
        {item.enabled ? (
          <ActionForm label="끄기" run={(reason) => adminDisableStrategy(item.id, reason)} onDone={reload} />
        ) : (
          <span className={styles.meta}>—</span>
        )}
      </td>
    </tr>
  );
}
