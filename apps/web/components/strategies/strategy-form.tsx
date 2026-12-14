'use client';
import { useState } from 'react';
import { createStrategy } from '@pass/api-client';
import { Button, Segmented } from '@pass/ds-web';
import { Field, FormAlert } from '@/components/auth/fields';
import { useSubmit } from '@/components/auth/use-submit';
import { emptyDraft, toBacktest, toRequest, type Draft, type Market } from './draft';
import { KindFields } from './kind-fields';
import { BacktestPanel } from './backtest-panel';

const kinds = [
  { id: 'PRICE_CONDITION', label: '가격 조건' },
  { id: 'REGULAR_BUY', label: '정기 매수' },
  { id: 'RULE', label: '규칙' },
] as const;

const markets = [
  { id: 'DOMESTIC', label: '국내' },
  { id: 'OVERSEAS', label: '미국' },
  { id: 'CRYPTO', label: '코인' },
] as const;

const symbolHint: Record<Market, string> = {
  DOMESTIC: '6자리 종목 코드, 예: 005930',
  OVERSEAS: '티커, 예: AAPL',
  CRYPTO: '원화 마켓 코드, 예: KRW-BTC',
};

/** 새 자동 주문: kind, market and symbol first, then the kind's own questions. It starts off; turning on asks again. */
export function StrategyForm({ onCreated }: { onCreated: () => void }) {
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [created, setCreated] = useState<string | null>(null);
  const { pending, error, run } = useSubmit();
  const set = (patch: Partial<Draft>) => setDraft((old) => ({ ...old, ...patch }));

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setCreated(null);
    const result = await run(() => createStrategy(toRequest(draft)));
    if (!result.ok) return;
    setCreated(result.data.name);
    setDraft({ ...emptyDraft, kind: draft.kind, market: draft.market });
    onCreated();
  };

  return (
    <section className="panel" aria-labelledby="strategy-new-title">
      <h2 id="strategy-new-title" className="section-title">
        새 자동 주문
      </h2>
      <form className="strategy-form" onSubmit={submit} noValidate>
        <Segmented label="종류" items={kinds} value={draft.kind} onChange={(kind) => set({ kind })} block />
        <Segmented label="시장" items={markets} value={draft.market} onChange={(market) => set({ market })} block />
        <div className="strategy-pair">
          <Field id="strategy-symbol" label="종목" value={draft.symbol} hint={symbolHint[draft.market]}
            onChange={(e) => set({ symbol: e.target.value })} autoComplete="off" />
          {draft.market === 'OVERSEAS' && (
            <label className="auth-field" htmlFor="strategy-exchange">
              <span>거래소</span>
              <select id="strategy-exchange" value={draft.exchange} onChange={(e) => set({ exchange: e.target.value })}>
                <option value="NASD">나스닥</option>
                <option value="NYSE">뉴욕</option>
                <option value="AMEX">아멕스</option>
              </select>
            </label>
          )}
        </div>
        <KindFields draft={draft} set={set} />
        <Field id="strategy-name" label="이름" value={draft.name} maxLength={40} hint="내 전략 안에서 겹치지 않게 지어 주세요"
          onChange={(e) => set({ name: e.target.value })} />
        <FormAlert error={error} info={created ? `"${created}"을(를) 만들었어요. 목록에서 켜면 시작해요` : null} />
        <Button type="submit" block disabled={pending || !draft.name.trim() || !draft.symbol.trim()}>
          {pending ? '만드는 중' : '만들기'}
        </Button>
        <p className="muted-note">주문은 내 가상계좌로만 가요. 실제 돈은 쓰이지 않아요</p>
      </form>
      <BacktestPanel request={() => toBacktest(draft)} market={draft.market} kind={draft.kind}
        ready={Boolean(draft.symbol.trim())} />
    </section>
  );
}
