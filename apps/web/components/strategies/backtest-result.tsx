'use client';
import { useState } from 'react';
import { formatMoney, formatRate, qty, tone, type BacktestResult } from '@pass/api-client';
import { TrendLine } from '@/components/charts/trend-line';
import { barTime, orderState } from '@/lib/backtest-text';

type Props = { result: BacktestResult; market: 'DOMESTIC' | 'OVERSEAS' | 'CRYPTO'; stockRule: boolean };

const SHOWN = 5;

/**
 * What would have happened: the return first, then how far it fell on the way, the fake orders and the costs. Only my
 * own value line is drawn, never the price itself (07 A15-2: past quotes are shown to their owner only, not charted).
 */
export function BacktestResultView({ result, market, stockRule }: Props) {
  const [all, setAll] = useState(false);
  const money = (value: string, signed = false) => formatMoney(value, result.currency, signed);
  const minute = result.interval === '1m';
  const values = result.equity.map((point) => Number(point.value));
  const orders = all ? result.orders : result.orders.slice(0, SHOWN);
  const unit = market === 'CRYPTO' ? '개' : '주';
  const costs = (Number(result.totalFee) + Number(result.totalTax)).toString();

  return (
    <section className="backtest-result" aria-label="돌려 본 결과">
      <div className="backtest-top">
        <div>
          <span className="backtest-label">
            {result.firstBarOn} ~ {result.lastBarOn} 동안 켜 두었다면
          </span>
          <strong className={`backtest-rate ${tone(result.returnRate)}`}>{formatRate(result.returnRate)}</strong>
          <span className="backtest-sub">
            {money(result.initialCash)} → {money(result.finalValue)}
          </span>
        </div>
        <TrendLine values={values} baseline={Number(result.initialCash)} label="내 평가금액 흐름" />
      </div>
      <dl className="backtest-stats">
        <div>
          <dt>최대 낙폭</dt>
          <dd>{Number(result.maxDrawdownRate) > 0 ? `-${result.maxDrawdownRate}%` : '없음'}</dd>
        </div>
        <div>
          <dt>체결된 주문</dt>
          <dd>{result.filledOrders}건</dd>
        </div>
        <div>
          <dt>수수료·세금</dt>
          <dd>{money(costs)}</dd>
        </div>
      </dl>
      {result.orders.length === 0 ? (
        <p className="muted-note">이 기간에는 조건에 닿지 않아 주문이 없었어요</p>
      ) : (
        <ul className="backtest-orders">
          {orders.map((order, i) => (
            <li key={`${order.at}-${i}`}>
              <time dateTime={order.at}>{barTime(order.at, minute)}</time>
              <span className={order.side === 'BUY' ? 'positive' : 'negative'}>{order.side === 'BUY' ? '매수' : '매도'}</span>
              <span className="backtest-what">
                {order.quantity ? `${qty(order.quantity)}${unit}` : order.amount ? money(order.amount) : ''}
                {order.price && ` · ${money(order.price)}`}
              </span>
              <span className={order.status === 'FILLED' ? 'backtest-ok' : 'backtest-no'}>{orderState(order)}</span>
            </li>
          ))}
        </ul>
      )}
      {result.orders.length > SHOWN && (
        <button type="button" className="text-button" onClick={() => setAll(!all)}>
          {all ? '접기' : `주문 ${result.orders.length}건 모두 보기`}
        </button>
      )}
      <p className="muted-note">
        {stockRule && '주식은 하루 봉으로 돌려요. 평균 5개는 5일 평균이에요(실제 자동 주문은 1분 봉). '}
        시세 {result.attribution} · 나에게만 보여요. 수수료·세금은 내 가상계좌와 같게 셈했고, 긴급 정지와 전략 한도는 넣지 않았어요.
        지나간 결과일 뿐 앞으로를 약속하지 않아요
      </p>
    </section>
  );
}
