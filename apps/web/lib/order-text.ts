import type { TradeOrder } from '@pass/api-client';

/** Order states in words, shared by the order answer and the order list (화면-기획-v2-문구.md 2장). */
export const orderStatusText: Record<TradeOrder['status'], string> = {
  CREATED: '기다리는 중',
  SENDING: '기다리는 중',
  ACCEPTED: '기다리는 중',
  PARTIALLY_FILLED: '일부 체결',
  FILLED: '체결',
  CANCELED: '취소됨',
  REJECTED: '거부됨',
  UNKNOWN: '확인 중',
};

/** States that can still change: the answer panel keeps reading the order while it is in one of these. */
export const openStatuses = new Set<TradeOrder['status']>([
  'CREATED',
  'SENDING',
  'ACCEPTED',
  'PARTIALLY_FILLED',
  'UNKNOWN',
]);

/**
 * Why an order was refused and what to do next, one voice (해요체). Codes come from risk (RiskRejectCodes) and the
 * virtual broker. An unknown code falls back to a general sentence, never the code itself.
 */
export const rejectText: Record<string, string> = {
  INSUFFICIENT_CASH: '주문 가능 금액이 부족해요 · 수량을 줄여 다시 주문해 주세요',
  INSUFFICIENT_QUANTITY: '매도할 수 있는 수량보다 많아요 · 수량을 줄여 다시 주문해 주세요',
  NOT_SENT: '주문 서버에 닿지 못했어요 · 잠시 뒤 다시 해 주세요',
  MARKET_CLOSED: '지금은 주문을 받지 않아요 · 정규장이 열리면 다시 주문해 주세요',
  QUOTE_UNAVAILABLE: '최근 가격을 받지 못했어요 · 잠시 뒤 다시 주문해 주세요',
  QUOTE_STALE: '가격이 오래됐어요 · 가격을 다시 받은 뒤 주문해 주세요',
  ACCOUNT_CLOSED: '닫힌 계좌예요 · 다른 계좌를 골라 주세요',
  PRICE_TOO_FAR: '가격이 현재가와 너무 멀어요 · 현재가 가까이로 바꿔 주세요',
  TICK_SIZE_INVALID: '호가 단위에 맞지 않는 가격이에요 · 가격을 단위에 맞게 바꿔 주세요',
  ORDER_AMOUNT_EXCEEDED: '한 번에 주문할 수 있는 금액을 넘었어요 · 수량을 줄여 주세요',
  ORDER_QTY_EXCEEDED: '한 번에 주문할 수 있는 수량을 넘었어요 · 나눠서 주문해 주세요',
  DAILY_COUNT_EXCEEDED: '오늘 주문 횟수를 다 썼어요 · 내일 다시 주문해 주세요',
  DAILY_AMOUNT_EXCEEDED: '오늘 매수할 수 있는 금액을 다 썼어요 · 내일 다시 주문해 주세요',
  DAILY_LOSS_REACHED: '오늘 손실 한도에 닿았어요 · 매도는 할 수 있고, 매수는 내일 다시 할 수 있어요',
  CONCENTRATION_EXCEEDED: '한 종목에 너무 많이 몰려요 · 수량을 줄여 주세요',
  ABNORMAL_REPEAT: '같은 주문을 너무 빨리 반복했어요 · 잠시 뒤 다시 주문해 주세요',
  INSTRUMENT_HALTED: '거래가 멈춘 종목이에요 · 거래가 다시 열리면 주문해 주세요',
  INSTRUMENT_UNKNOWN: '주문할 수 있는 종목인지 확인하지 못했어요 · 종목 찾기에서 다시 골라 주세요',
  FX_UNAVAILABLE: '환율을 확인하지 못했어요 · 잠시 뒤 다시 주문해 주세요',
  KILL_SWITCH_ON: '지금은 모든 주문을 잠시 멈췄어요 · 다시 열리면 주문해 주세요',
  SNAPSHOT_STALE: '계좌 정보를 확인하지 못했어요 · 매도는 할 수 있고, 매수는 잠시 뒤 다시 해 주세요',
  LIVE_ENV_FORBIDDEN: '가상계좌에서만 주문할 수 있어요 · 가상계좌를 골라 주세요',
  ORDER_AMOUNT_TOO_SMALL: '최소 주문 금액(5,000원)보다 작아요 · 금액이나 수량을 늘려 주세요',
  STRATEGY_ORDER_AMOUNT_EXCEEDED: '이 전략이 한 번에 주문할 수 있는 금액을 넘었어요 · 수량이나 금액을 줄여 주세요',
  STRATEGY_DAILY_COUNT_EXCEEDED: '이 전략의 오늘 주문 횟수를 다 써서 꺼졌어요 · 내일 다시 켜 주세요',
  STRATEGY_DAILY_AMOUNT_EXCEEDED: '이 전략이 오늘 매수할 수 있는 금액을 다 써서 꺼졌어요 · 내일 다시 켜 주세요',
};
export const rejectReason = (code: string) =>
  rejectText[code] ?? '주문 조건이 맞지 않아요 · 가격과 수량을 확인해 다시 주문해 주세요';

/** Codes where the limit itself is worth showing (A7: limits are mentioned only when one is crossed). */
export const limitCodes = new Set(['ORDER_AMOUNT_EXCEEDED', 'ORDER_QTY_EXCEEDED', 'DAILY_COUNT_EXCEEDED', 'DAILY_AMOUNT_EXCEEDED']);
