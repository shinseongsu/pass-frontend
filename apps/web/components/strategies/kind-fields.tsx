'use client';
import { Segmented } from '@pass/ds-web';
import { Field } from '@/components/auth/fields';
import { byAmount, unit, type Draft } from './draft';

type Props = { draft: Draft; set: (patch: Partial<Draft>) => void };

const sides = [{ id: 'BUY', label: '사기' }, { id: 'SELL', label: '팔기' }] as const;
const triggers = [{ id: 'PRICE_LTE', label: '이하가 되면' }, { id: 'PRICE_GTE', label: '이상이 되면' }] as const;
const types = [{ id: 'MARKET', label: '시장가' }, { id: 'LIMIT', label: '지정가' }] as const;
const cycles = [{ id: 'DAILY', label: '매일' }, { id: 'WEEKLY', label: '매주' }, { id: 'MONTHLY', label: '매달' }] as const;
const days = [['MON', '월'], ['TUE', '화'], ['WED', '수'], ['THU', '목'], ['FRI', '금']] as const;
const rules = [
  ['MA_CROSS_UP', '짧은 평균이 긴 평균을 넘어설 때'],
  ['MA_CROSS_DOWN', '짧은 평균이 긴 평균 아래로 내려갈 때'],
  ['PRICE_ABOVE', '가격이 이상일 때'],
  ['PRICE_BELOW', '가격이 이하일 때'],
  ['CHANGE_RATE_ABOVE', '전일 대비 등락률이 이상일 때'],
  ['CHANGE_RATE_BELOW', '전일 대비 등락률이 이하일 때'],
] as const;

/** The order size: an amount for a coin market buy, otherwise a quantity. */
function SizeField({ draft, set }: Props) {
  if (byAmount(draft)) {
    return <Field id="strategy-amount" label={`금액(${unit(draft.market)})`} inputMode="decimal" value={draft.amount}
      onChange={(e) => set({ amount: e.target.value })} />;
  }
  return <Field id="strategy-qty" label={draft.market === 'CRYPTO' ? '수량(개)' : '수량(주)'} inputMode="decimal"
    value={draft.quantity} onChange={(e) => set({ quantity: e.target.value })} />;
}

function RuleFields({ draft, set }: Props) {
  const average = draft.rule === 'MA_CROSS_UP' || draft.rule === 'MA_CROSS_DOWN';
  return (
    <>
      <label className="auth-field" htmlFor="strategy-rule">
        <span>규칙</span>
        <select id="strategy-rule" value={draft.rule} onChange={(e) => set({ rule: e.target.value as Draft['rule'] })}>
          {rules.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
      {average ? (
        <div className="strategy-pair">
          <Field id="strategy-short" label="짧은 평균(분)" inputMode="numeric" value={draft.shortBars} onChange={(e) => set({ shortBars: e.target.value })} />
          <Field id="strategy-long" label="긴 평균(분)" inputMode="numeric" value={draft.longBars} onChange={(e) => set({ longBars: e.target.value })} />
        </div>
      ) : (
        <Field id="strategy-level" label={draft.rule.startsWith('PRICE') ? `기준 가격(${unit(draft.market)})` : '기준 등락률(%)'}
          inputMode="decimal" value={draft.level} onChange={(e) => set({ level: e.target.value })} />
      )}
      <Segmented label="방향" items={sides} value={draft.side} onChange={(side) => set({ side })} block />
      <div className="strategy-pair">
        <SizeField draft={draft} set={set} />
        <Field id="strategy-cooldown" label="주문 뒤 쉬는 시간(분)" inputMode="numeric" value={draft.cooldown}
          onChange={(e) => set({ cooldown: e.target.value })} />
      </div>
      <p className="muted-note">1분마다 판단하고, 맞지 않다가 맞게 바뀐 순간에 시장가로 한 번 주문해요</p>
    </>
  );
}

/** The questions of one kind (07 A4-1). Buy and sell keep their colours elsewhere; here they are plain choices. */
export function KindFields({ draft, set }: Props) {
  if (draft.kind === 'RULE') return <RuleFields draft={draft} set={set} />;
  if (draft.kind === 'REGULAR_BUY') {
    return (
      <>
        <Segmented label="주기" items={cycles} value={draft.cycle} onChange={(cycle) => set({ cycle })} block />
        {draft.cycle === 'WEEKLY' && (
          <Segmented label="요일" items={days.map(([id, label]) => ({ id, label }))} value={draft.dayOfWeek}
            onChange={(dayOfWeek) => set({ dayOfWeek })} block />
        )}
        {draft.cycle === 'MONTHLY' && (
          <Field id="strategy-day" label="날짜(1~28일)" inputMode="numeric" value={draft.dayOfMonth} onChange={(e) => set({ dayOfMonth: e.target.value })} />
        )}
        <SizeField draft={draft} set={set} />
        <p className="muted-note">장 시작 5분 뒤 시장가로 사요. 쉬는 날이면 다음 거래일에 사요</p>
      </>
    );
  }
  return (
    <>
      <div className="strategy-pair">
        <Field id="strategy-trigger" label={`조건 가격(${unit(draft.market)})`} inputMode="decimal" value={draft.triggerPrice}
          onChange={(e) => set({ triggerPrice: e.target.value })} />
      </div>
      <Segmented label="조건" items={triggers} value={draft.trigger} onChange={(trigger) => set({ trigger })} block />
      <Segmented label="방향" items={sides} value={draft.side} onChange={(side) => set({ side })} block />
      <Segmented label="주문 방식" items={types} value={draft.orderType} onChange={(orderType) => set({ orderType })} block />
      <div className="strategy-pair">
        {draft.orderType === 'LIMIT' && (
          <Field id="strategy-price" label={`주문 가격(${unit(draft.market)})`} inputMode="decimal" value={draft.orderPrice}
            onChange={(e) => set({ orderPrice: e.target.value })} />
        )}
        <SizeField draft={draft} set={set} />
      </div>
      <p className="muted-note">조건에 닿으면 한 번만 주문하고 끝나요</p>
    </>
  );
}
