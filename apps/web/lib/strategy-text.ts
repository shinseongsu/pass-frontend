import { rejectReason } from './order-text';
import type { Strategy, StrategyRun, StrategyParams, RuleConditionInput } from '@pass/api-client';

export const kindLabel: Record<Strategy['kind'], string> = {
  PRICE_CONDITION: '가격 조건 주문',
  REGULAR_BUY: '정기 매수',
  RULE: '규칙 주문',
};

const won = (value: string | undefined, market: Strategy['market']) =>
  value === undefined ? '' : market === 'OVERSEAS' ? `$${value}` : `${Number(value).toLocaleString('ko-KR')}원`;

const size = (p: StrategyParams, market: Strategy['market']) =>
  p.amount ? won(p.amount, market) : market === 'CRYPTO' ? `${p.quantity}개` : `${p.quantity}주`;

const days: Record<string, string> = { MON: '월', TUE: '화', WED: '수', THU: '목', FRI: '금' };

function conditionText(c: RuleConditionInput, market: Strategy['market']): string {
  switch (c.type) {
    case 'MA_CROSS_UP':
      return `${c.shortBars}분 평균이 ${c.longBars}분 평균을 넘어설 때`;
    case 'MA_CROSS_DOWN':
      return `${c.shortBars}분 평균이 ${c.longBars}분 평균 아래로 내려갈 때`;
    case 'PRICE_ABOVE':
      return `${won(c.price, market)} 이상`;
    case 'PRICE_BELOW':
      return `${won(c.price, market)} 이하`;
    case 'CHANGE_RATE_ABOVE':
      return `전일보다 ${c.percent}% 이상`;
    default:
      return `전일보다 ${c.percent}% 이하`;
  }
}

/** One sentence that says what the strategy does, in the user's words. */
export function describe(s: Strategy): string {
  const p = s.params;
  const side = p.side === 'SELL' ? '팔아요' : '사요';
  if (s.kind === 'PRICE_CONDITION') {
    const when = `${won(p.triggerPrice, s.market)} ${p.trigger === 'PRICE_GTE' ? '이상이' : '이하가'} 되면`;
    const how = p.orderType === 'LIMIT' ? `${won(p.orderPrice, s.market)}에` : '시장가로';
    return `${when} ${how} ${size(p, s.market)} ${side}`;
  }
  if (s.kind === 'REGULAR_BUY') {
    const cycle = p.cycle === 'DAILY' ? '매일' : p.cycle === 'WEEKLY' ? `매주 ${days[p.dayOfWeek ?? ''] ?? ''}요일` : `매달 ${p.dayOfMonth}일`;
    return `${cycle} ${won(p.amount, s.market)}어치 사요`;
  }
  const when = (p.conditions ?? []).map((c) => conditionText(c, s.market)).join(', ');
  return `${when} 시장가로 ${size(p, s.market)} ${side}`;
}

export const stopText: Record<string, string> = {
  USER: '내가 껐어요',
  LIMIT_REACHED: '주문 한도에 닿아 꺼졌어요',
  REJECTED: '주문이 거절되어 꺼졌어요',
  WITHDRAWN: '탈퇴로 꺼졌어요',
  RUNAWAY: '1분에 주문이 너무 많아 꺼졌어요',
  OPERATOR: '운영자가 껐어요',
  EXPIRED: '기한이 지나 꺼졌어요',
  DONE: '조건에 닿아 주문했어요',
  // 07 A7 권리락일: the condition's prices are from before a split, so it ended; a new one uses new prices.
  CORPORATE_ACTION: '주식분할·병합으로 가격 기준이 바뀌어 꺼졌어요 · 새 가격으로 다시 만들어 주세요',
};

const reasons: Record<string, string> = {
  CONDITION_HIT: '조건에 닿았어요',
  REGULAR_BUY: '정기 매수 날이에요',
  RULE_MATCHED: '규칙이 맞았어요',
  QUANTITY_ZERO: '금액이 1주 값보다 작아 건너뛰었어요',
  NO_ACCOUNT: '가상계좌가 없어 건너뛰었어요',
  ACCOUNT_UNAVAILABLE: '계좌를 확인하지 못해 건너뛰었어요',
  RATE_LIMITED: '1분 주문 수가 많아 건너뛰었어요',
  CORPORATE_ACTION: '주식분할·병합 반영일이라 쉬었어요',
};

const results: Record<string, string> = {
  ACCEPTED: '접수됨',
  PARTIALLY_FILLED: '일부 체결',
  FILLED: '체결됨',
  CANCELED: '취소됨',
  REJECTED: '거절됨',
  REFUSED: '보내지 못함',
  UNKNOWN: '확인 중',
  NOT_SENT: '보내지 못함',
};

/** "매수 주문 · 체결됨" or "건너뜀 · 사유", and the why of a refusal when there is one. */
export function runText(run: StrategyRun): { title: string; detail: string } {
  if (run.kind === 'SKIP') return { title: '건너뜀', detail: reasons[run.reason] ?? run.reason };
  const title = `${run.kind === 'BUY' ? '매수' : '매도'} 주문 · ${results[run.orderResult ?? ''] ?? '보내는 중'}`;
  return { title, detail: reasons[run.reason] ?? run.reason };
}

const why = (code: string | null | undefined) => (code ? ` · ${rejectReason(code).split(' · ')[0]}` : '');

/**
 * The state line of a strategy (T-1·T-4): on and watching, on but waiting for the next session after a passing
 * refusal, on but without quotes (subscription limit), or why it is off — with the refusal in words when there is one.
 */
export function stateText(s: Strategy): string {
  if (s.enabled) {
    if (s.retryOn) return `켜짐 · ${s.retryOn.slice(5).replace('-', '월 ')}일 장에 다시 시도해요${why(s.lastRejectCode)}`;
    if (s.quoteState === 'LIMITED') return '켜짐 · 실시간 시세 자리가 모자라 지금은 쉬고 있어요';
    if (s.restingFor === 'CASH_DIVIDEND') return '켜짐 · 오늘은 배당락일이라 쉬어요 · 내일 다시 봐요';
    if (s.restingFor) return `켜짐 · 오늘은 ${s.restingFor === 'SPLIT' ? '주식분할' : '주식병합'} 반영일이라 쉬어요 · 내일부터 새 가격으로 다시 봐요`;
    if (s.kind === 'REGULAR_BUY' && s.nextRunOn) return `켜짐 · 다음 ${s.nextRunOn.slice(5).replace('-', '월 ')}일`;
    return '켜짐 · 지켜보는 중';
  }
  const base = s.stopReason ? stopText[s.stopReason] ?? '꺼짐' : '꺼짐';
  return s.stopReason === 'LIMIT_REACHED' || s.stopReason === 'REJECTED' ? base + why(s.lastRejectCode) : base;
}
