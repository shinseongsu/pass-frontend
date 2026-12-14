'use client';
import { fetchKillSwitch, killSwitchOff, killSwitchOn, type KillSwitchState } from '@pass/api-client';
import { useAdminData } from '@/lib/use-admin-data';
import { ActionForm } from '../action-form';
import { LoadState, when } from '../loaded';
import * as styles from '@/styles/panel.css';

const load = (signal: AbortSignal) => fetchKillSwitch({ signal });
const scopeName: Record<string, string> = { GLOBAL: '모든 새 주문', STRATEGIES: '전략 주문만' };

/**
 * 긴급 정지 (05 6-9). On: a reason only, at once. Off: the OTP again, and only at the version shown here — if anything
 * changed meanwhile the server refuses and this list reloads. Orders still UNKNOWN are shown, not blocking.
 */
export function KillSwitchPanel() {
  const { state, reload } = useAdminData(load);
  return (
    <LoadState state={state}>
      {(board) => (
        <div className={styles.stack}>
          {board.unknownOrders !== null && board.unknownOrders > 0 && (
            <p className={styles.message.error} role="status">
              결과를 아직 모르는 주문이 {board.unknownOrders}건 있어요. 끄기 전에 주문 운영에서 확인해 보세요
            </p>
          )}
          {board.switches.map((item) => (
            <SwitchCard key={item.scope} item={item} reload={reload} />
          ))}
        </div>
      )}
    </LoadState>
  );
}

function SwitchCard({ item, reload }: { item: KillSwitchState; reload: () => void }) {
  return (
    <section className={styles.card} aria-label={`${scopeName[item.scope] ?? item.scope} 긴급 정지`}>
      <div className={styles.cardHead}>
        <h2 className={styles.cardTitle}>{scopeName[item.scope] ?? item.scope}</h2>
        <span className={styles.meta}>
          {when(item.changedAt)} · 버전 {item.version}
        </span>
      </div>
      <p className={styles.big}>
        <span className={`${styles.dot} ${item.on ? styles.tone.bad : styles.tone.good}`} aria-hidden />
        {item.on ? '멈춤' : '주문 받는 중'}
      </p>
      <p className={styles.meta}>마지막 변경 방식 {item.triggerKind === 'MANUAL' ? '운영자' : item.triggerKind}</p>
      {item.on ? (
        <ActionForm
          label="긴급 정지 끄기"
          otp
          run={(reason, otp) =>
            killSwitchOff({ scope: item.scope, reason, otp, expectedVersion: item.version })
          }
          onDone={reload}
          onRefused={(code) => code === 'VERSION_CHANGED' && reload()}
        />
      ) : (
        <ActionForm
          label="긴급 정지 켜기"
          variant="primary"
          run={(reason) => killSwitchOn(item.scope, reason)}
          onDone={reload}
        />
      )}
    </section>
  );
}
