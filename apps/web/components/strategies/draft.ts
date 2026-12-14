import type { BacktestSubject, NewStrategy, RuleConditionInput, StrategyKind, StrategyParams } from '@pass/api-client';

export type Market = 'DOMESTIC' | 'OVERSEAS' | 'CRYPTO';

/** Everything the form holds, as typed (strings), before it becomes a request. */
export type Draft = {
  kind: StrategyKind;
  market: Market;
  name: string;
  symbol: string;
  exchange: string;
  side: 'BUY' | 'SELL';
  trigger: 'PRICE_LTE' | 'PRICE_GTE';
  triggerPrice: string;
  orderType: 'MARKET' | 'LIMIT';
  orderPrice: string;
  quantity: string;
  amount: string;
  cycle: 'DAILY' | 'WEEKLY' | 'MONTHLY';
  dayOfWeek: string;
  dayOfMonth: string;
  rule: RuleConditionInput['type'];
  shortBars: string;
  longBars: string;
  level: string;
  cooldown: string;
};

export const emptyDraft: Draft = {
  kind: 'PRICE_CONDITION', market: 'DOMESTIC', name: '', symbol: '', exchange: 'NASD', side: 'BUY', trigger: 'PRICE_LTE',
  triggerPrice: '', orderType: 'MARKET', orderPrice: '', quantity: '', amount: '', cycle: 'WEEKLY', dayOfWeek: 'MON',
  dayOfMonth: '10', rule: 'MA_CROSS_UP', shortBars: '5', longBars: '20', level: '', cooldown: '60',
};

const environment: Record<Market, string> = { DOMESTIC: 'kr-virtual', OVERSEAS: 'us-virtual', CRYPTO: 'crypto-virtual' };

/** Coins spend an amount on a market buy; every other order names a quantity (the server checks the same). */
export const byAmount = (d: Draft) =>
  d.kind === 'REGULAR_BUY' || (d.market === 'CRYPTO' && d.side === 'BUY' && (d.kind === 'RULE' || d.orderType === 'MARKET'));

function condition(d: Draft): RuleConditionInput {
  if (d.rule === 'MA_CROSS_UP' || d.rule === 'MA_CROSS_DOWN') {
    return { type: d.rule, shortBars: Number(d.shortBars), longBars: Number(d.longBars) };
  }
  if (d.rule === 'PRICE_ABOVE' || d.rule === 'PRICE_BELOW') return { type: d.rule, price: d.level };
  return { type: d.rule, percent: d.level };
}

function params(d: Draft): StrategyParams {
  const size = byAmount(d) ? { amount: d.amount } : { quantity: d.quantity };
  if (d.kind === 'REGULAR_BUY') {
    return {
      amount: d.amount,
      cycle: d.cycle,
      dayOfWeek: d.cycle === 'WEEKLY' ? d.dayOfWeek : undefined,
      dayOfMonth: d.cycle === 'MONTHLY' ? Number(d.dayOfMonth) : undefined,
    };
  }
  if (d.kind === 'RULE') return { conditions: [condition(d)], side: d.side, cooldownMinutes: Number(d.cooldown), ...size };
  return {
    trigger: d.trigger,
    triggerPrice: d.triggerPrice,
    side: d.side,
    orderType: d.orderType,
    orderPrice: d.orderType === 'LIMIT' ? d.orderPrice : undefined,
    ...size,
  };
}

export const toRequest = (d: Draft): NewStrategy => ({
  name: d.name.trim(),
  kind: d.kind,
  environment: environment[d.market],
  symbol: d.symbol.trim().toUpperCase(),
  exchangeCode: d.market === 'OVERSEAS' ? d.exchange : undefined,
  params: params(d),
});

export const unit = (market: Market) => (market === 'OVERSEAS' ? '달러' : '원');

/** The draft as a backtest subject (07 A15-7): the create fields without the name. */
export function toBacktest(d: Draft): BacktestSubject {
  const { kind, environment, symbol, exchangeCode, params } = toRequest(d);
  return { kind, environment, symbol, exchangeCode, params };
}
