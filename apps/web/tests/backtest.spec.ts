import { test, expect } from './fixtures';

const strategy = {
  id: '0193a1f2-7c00-7000-8a11-1b2c3d4e5f99', name: '매일 모으기', kind: 'REGULAR_BUY', environment: 'kr-virtual', market: 'DOMESTIC',
  exchange: 'KRX', symbol: '005930', params: { amount: '1000000', cycle: 'DAILY' }, enabled: false, state: 'ACTIVE', stopReason: null,
  nextRunOn: null, ordersToday: 0, createdAt: '2026-12-13T05:00:00Z', version: 0,
};
const order = (at: string, amount: string, fee: string, price: string) => ({
  at, side: 'BUY', reason: 'REGULAR_BUY', status: 'FILLED', price, quantity: '14', amount, fee, tax: '0', code: null,
});
const result = {
  source: 'KIS', attribution: '한국투자증권 모의투자', visibility: 'OWNER_ONLY', currency: 'KRW', interval: '1d', bars: 2,
  firstBarOn: '2026-12-07', lastBarOn: '2026-12-08', initialCash: '10000000', finalValue: '10041724', cash: '8025724',
  holdingQuantity: '28', returnRate: '0.42', maxDrawdownRate: '0.14', totalFee: '276', totalTax: '0', filledOrders: 2,
  orders: [order('2026-12-06T15:00:00Z', '980000', '137', '70000'), order('2026-12-07T15:00:00Z', '994000', '139', '71000')],
  equity: [{ at: '2026-12-06T15:00:00Z', value: '9985863' }, { at: '2026-12-07T15:00:00Z', value: '10041724' }],
};
const run = { id: 'b1', strategyId: strategy.id, strategyName: strategy.name, kind: 'REGULAR_BUY', market: 'DOMESTIC', symbol: '005930',
  interval: '1d', from: '2026-09-14', to: '2026-12-13', createdAt: '2026-12-13T05:00:00Z', finishedAt: null, errorCode: null };

test('a saved strategy is run on past bars and shows the return, the drawdown, the orders and whose data it is', async ({ page }) => {
  const started: unknown[] = [];
  let reads = 0;
  await page.route('**/api/v1/strategies', (route) => route.fulfill({ json: { strategies: [strategy], killSwitchOn: false, maxPerUser: 20 } }));
  await page.route('**/api/v1/strategies/runs?*', (route) => route.fulfill({ json: { runs: [] } }));
  await page.route('**/api/v1/strategies/backtests', (route) => {
    started.push(route.request().postDataJSON());
    return route.fulfill({ status: 202, json: { ...run, status: 'QUEUED', result: null } });
  });
  await page.route('**/api/v1/strategies/backtests/b1', (route) => {
    reads += 1;
    return route.fulfill({ json: reads < 2 ? { ...run, status: 'RUNNING', result: null } : { ...run, status: 'DONE', result } });
  });
  await page.goto('/strategies');
  const row = page.getByRole('listitem').filter({ hasText: '매일 모으기' });
  await row.getByRole('button', { name: '돌려 보기' }).click();
  await row.getByRole('tab', { name: '1년' }).click();
  await row.getByRole('button', { name: '과거로 돌려 보기' }).click();
  const shown = row.getByRole('region', { name: '돌려 본 결과' });
  await expect(shown).toContainText('+0.42%');
  await expect(shown).toContainText('10,000,000원 → 10,041,724원');
  await expect(shown).toContainText('-0.14%');
  await expect(shown).toContainText('276원');
  await expect(shown).toContainText('14주 · 70,000원');
  await expect(shown).toContainText('한국투자증권 모의투자 · 나에게만 보여요');
  expect(started).toHaveLength(1);
  expect(started[0]).toMatchObject({ strategyId: strategy.id, interval: '1d' });
  expect((started[0] as { from: string }).from).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});

test('a draft can be run before it is made, and a failure says why in words', async ({ page }) => {
  const started: unknown[] = [];
  await page.route('**/api/v1/strategies', (route) => route.fulfill({ json: { strategies: [], killSwitchOn: false, maxPerUser: 20 } }));
  await page.route('**/api/v1/strategies/runs?*', (route) => route.fulfill({ json: { runs: [] } }));
  await page.route('**/api/v1/strategies/backtests', (route) => {
    started.push(route.request().postDataJSON());
    return route.fulfill({ status: 202, json: { ...run, strategyId: null, status: 'FAILED', errorCode: 'NO_BARS', result: null } });
  });
  await page.goto('/strategies');
  const form = page.getByRole('region', { name: '새 자동 주문' });
  await expect(form.getByRole('button', { name: '과거로 돌려 보기' })).toBeDisabled();
  await form.getByLabel('종목').fill('005930');
  await form.getByLabel('조건 가격(원)').fill('70000');
  await form.getByLabel('수량(주)').fill('2');
  await form.getByRole('button', { name: '과거로 돌려 보기' }).click();
  await expect(form.getByText('이 기간에는 거래된 시세가 없어요', { exact: false })).toBeVisible();
  expect(started[0]).toMatchObject({ kind: 'PRICE_CONDITION', environment: 'kr-virtual', symbol: '005930', interval: '1d',
    params: { trigger: 'PRICE_LTE', triggerPrice: '70000', quantity: '2' } });
  expect(started[0]).not.toHaveProperty('name');
});
