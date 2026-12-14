// The names an operator reads for each risk limit key (05 6-7 표). Unknown keys show as they are.
const labels: Record<string, string> = {
  max_order_amount: '1회 주문 금액(원)',
  max_order_qty: '1회 주문 수량',
  max_daily_order_count: '하루 주문 횟수',
  max_daily_buy_amount: '하루 매수 금액(원)',
  max_price_deviation_pct: '가격 괴리(%)',
  quote_max_age_seconds: '시세 나이(초)',
  market_order_buffer_pct: '시장가 여유(%)',
  abnormal_repeat_count: '같은 주문 반복 횟수',
  abnormal_repeat_window_seconds: '같은 주문 반복 시간(초)',
  max_daily_loss: '하루 손실(원)',
  max_position_weight_pct: '한 종목 비중(%)',
  snapshot_max_age_minutes: '계좌 스냅숏 나이(분)',
  min_order_amount: '최소 주문 금액(원)',
};

export const limitLabel = (key: string) => labels[key] ?? key;
