import type { BacktestOrder } from '@pass/api-client';

/** Why a run did not finish, in the user's words (07 A15-6 error codes). */
export const failureText: Record<string, string> = {
  NO_BARS: '이 기간에는 거래된 시세가 없어요. 기간이나 종목을 바꿔 보세요',
  SYMBOL_NOT_FOUND: '시세를 찾을 수 없는 종목이에요',
  BARS_UNAVAILABLE: '지난 시세를 받지 못했어요. 잠시 뒤 다시 해 주세요',
  TERMS_UNAVAILABLE: '가상계좌 규칙(수수료·세금)을 읽지 못했어요. 잠시 뒤 다시 해 주세요',
  INTERRUPTED: '서버가 다시 시작되어 멈췄어요. 다시 해 주세요',
  INTERNAL_ERROR: '돌려 보다가 문제가 생겼어요. 잠시 뒤 다시 해 주세요',
};

const codes: Record<string, string> = {
  INSUFFICIENT_CASH: '현금이 모자라 거절',
  INSUFFICIENT_QUANTITY: '가진 수량이 모자라 거절',
  ORDER_AMOUNT_TOO_SMALL: '5,000원보다 적어 거절',
  QUANTITY_ZERO: '금액이 1주 값보다 작아 건너뜀',
  NO_NEXT_BAR: '기간 끝이라 주문하지 않음',
  END_OF_DAY: '지정가에 닿지 않아 장 끝에 취소',
  END_OF_PERIOD: '지정가에 닿지 않아 기다리는 중',
};

/** "체결" or the reason in a few words. */
export function orderState(order: BacktestOrder): string {
  if (order.status === 'FILLED') return '체결';
  return (order.code && codes[order.code]) ?? '주문 안 됨';
}

/** Bar time as a date (day bars) or date and minute (coin minute bars), in Seoul time. */
export function barTime(at: string, minute: boolean): string {
  return new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul',
    month: 'numeric',
    day: 'numeric',
    ...(minute ? { hour: '2-digit', minute: '2-digit', hour12: false } : {}),
  }).format(new Date(at));
}
