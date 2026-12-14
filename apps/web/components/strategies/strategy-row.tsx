'use client';
import { useState } from 'react';
import { CalendarClock, Crosshair, Waypoints } from 'lucide-react';
import { deleteStrategy, disableStrategy, enableStrategy, type SocialProvider, type Strategy } from '@pass/api-client';
import { Button } from '@pass/ds-web';
import { Field, FormAlert } from '@/components/auth/fields';
import { useSubmit } from '@/components/auth/use-submit';
import { describe, kindLabel, stateText } from '@/lib/strategy-text';
import { SocialConfirm } from './social-confirm';
import { BacktestPanel } from './backtest-panel';

const icons = { PRICE_CONDITION: Crosshair, REGULAR_BUY: CalendarClock, RULE: Waypoints };

/**
 * One strategy: what it does in a sentence, its state, and on/off. Turning on asks for the password again in place
 * (사용자 결정 2026-12-13); turning off is one tap. A finished price condition can only be deleted.
 */
type Props = { strategy: Strategy; onChanged: () => void; socialOnly: SocialProvider[] | null };

export function StrategyRow({ strategy, onChanged, socialOnly }: Props) {
  const [asking, setAsking] = useState(false);
  const [testing, setTesting] = useState(false);
  const [password, setPassword] = useState('');
  const { pending, error, setError, run } = useSubmit();
  const Icon = icons[strategy.kind];
  const done = strategy.state === 'DONE';

  const turnOn = async (event: React.FormEvent) => {
    event.preventDefault();
    const result = await run(() => enableStrategy(strategy.id, password));
    setPassword('');
    if (!result.ok) return;
    setAsking(false);
    onChanged();
  };
  const act = async (call: () => ReturnType<typeof disableStrategy> | ReturnType<typeof deleteStrategy>) => {
    const result = await run(call);
    if (result.ok) onChanged();
  };

  return (
    <li className="strategy-item">
      <div className="strategy-line">
        <span className={`icon-tile ${strategy.enabled ? 'on' : ''}`} aria-hidden="true">
          <Icon />
        </span>
        <div className="strategy-main">
          <strong>{strategy.name}</strong>
          <span className="strategy-what">
            {kindLabel[strategy.kind]} · {strategy.symbol} · {describe(strategy)}
          </span>
          <span className={`strategy-state ${strategy.enabled ? 'on' : ''}`}>
            {stateText(strategy)}
            {strategy.ordersToday > 0 && ` · 오늘 주문 ${strategy.ordersToday}건`}
          </span>
        </div>
        <div className="strategy-actions">
          <Button variant="subtle" size="small" aria-expanded={testing} onClick={() => setTesting(!testing)}>
            돌려 보기
          </Button>
          {strategy.enabled ? (
            <Button variant="secondary" size="small" disabled={pending} onClick={() => act(() => disableStrategy(strategy.id))}>
              끄기
            </Button>
          ) : (
            <>
              {!done && !asking && (
                <Button size="small" onClick={() => { setError(null); setAsking(true); }}>
                  켜기
                </Button>
              )}
              <Button variant="subtle" size="small" disabled={pending} onClick={() => act(() => deleteStrategy(strategy.id))}>
                지우기
              </Button>
            </>
          )}
        </div>
      </div>
      {asking && socialOnly && <SocialConfirm strategyId={strategy.id} providers={socialOnly} onCancel={() => setAsking(false)} />}
      {asking && !socialOnly && (
        <form className="strategy-confirm" onSubmit={turnOn} noValidate>
          <Field
            id={`confirm-${strategy.id}`}
            label="켜려면 비밀번호를 다시 입력해 주세요"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            hint="켜면 조건이 맞을 때 내 가상계좌로 바로 주문해요"
          />
          <div className="strategy-confirm-actions">
            <Button variant="subtle" size="small" onClick={() => setAsking(false)}>
              그만두기
            </Button>
            <Button type="submit" size="small" disabled={pending || !password}>
              {pending ? '확인 중' : '확인하고 켜기'}
            </Button>
          </div>
        </form>
      )}
      {testing && (
        <BacktestPanel request={() => ({ strategyId: strategy.id })} market={strategy.market} kind={strategy.kind} />
      )}
      <FormAlert error={error} />
    </li>
  );
}
