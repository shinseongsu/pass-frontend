'use client';
import { FormAlert } from '@/components/auth/fields';
import { EmptyState } from '@/components/illust/empty-state';
import { AppShell } from '@/components/layout/app-shell';
import { useSocialStepUp } from '@/hooks/use-social-step-up';
import { useStrategies } from '@/hooks/use-strategies';
import { RunList } from './run-list';
import { StrategyForm } from './strategy-form';
import { StrategyRow } from './strategy-row';

/**
 * 자동 주문: my strategies with on/off, a form for a new one beside them, and what they did. Orders go only to my own
 * virtual accounts. While the kill switch is on the list says so once, and turning on is refused by the server.
 */
export function StrategiesView() {
  const { list, runs, error, reload } = useStrategies();
  const stepUp = useSocialStepUp(reload);
  const strategies = list?.strategies ?? [];
  const on = strategies.filter((s) => s.enabled).length;
  return (
    <AppShell>
      <div className="page-head">
        <h1 className="page-title">자동 주문</h1>
        {list && (
          <span className="muted-note">
            켜짐 {on}개 · 전체 {strategies.length}/{list.maxPerUser}개
          </span>
        )}
      </div>
      <div className="two-col">
        <div className="col">
          <section className="panel" aria-labelledby="strategy-list-title">
            <h2 id="strategy-list-title" className="section-title">
              내 자동 주문
            </h2>
            {list?.killSwitchOn && (
              <p className="strategy-notice" role="status">
                지금은 모든 자동 주문이 멈춰 있어요(긴급 정지). 풀리면 켜 둔 전략이 다시 지켜봐요
              </p>
            )}
            <FormAlert error={stepUp.error ?? error} />
            {list && strategies.length === 0 ? (
              <EmptyState art="orders" title="아직 자동 주문이 없어요" />
            ) : (
              <ul className="row-list">
                {strategies.map((strategy) => (
                  <StrategyRow key={strategy.id} strategy={strategy} onChanged={reload} socialOnly={stepUp.socialOnly} />
                ))}
              </ul>
            )}
          </section>
          <RunList runs={runs} />
        </div>
        <StrategyForm onCreated={reload} />
      </div>
    </AppShell>
  );
}
