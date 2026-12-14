import { test, expect } from './fixtures';

const base = {
  environment: 'kr-virtual', market: 'DOMESTIC', exchange: 'KRX', state: 'ACTIVE', stopReason: null, nextRunOn: null,
  ordersToday: 0, createdAt: '2026-12-13T05:00:00Z', version: 0,
};
const condition = {
  ...base, id: '0193a1f2-7c00-7000-8a11-1b2c3d4e5f61', name: '싸게 사기', kind: 'PRICE_CONDITION', symbol: '005930', enabled: false,
  params: { trigger: 'PRICE_LTE', triggerPrice: '70000', side: 'BUY', orderType: 'MARKET', quantity: '2' },
};

test('a new price condition starts off, and turning it on asks for the password again', async ({ page }) => {
  let list = [] as (typeof condition)[];
  const created: unknown[] = [];
  const stepUps: unknown[] = [];
  let enableToken: string | null = null;
  await page.route('**/api/v1/strategies', (route) => {
    if (route.request().method() === 'POST') {
      created.push(route.request().postDataJSON());
      list = [condition];
      return route.fulfill({ status: 201, json: condition });
    }
    return route.fulfill({ json: { strategies: list, killSwitchOn: false, maxPerUser: 20 } });
  });
  await page.route('**/api/v1/strategies/runs?*', (route) => route.fulfill({ json: { runs: [] } }));
  await page.route('**/api/v1/auth/step-up', (route) => {
    stepUps.push(route.request().postDataJSON());
    return route.fulfill({ json: { stepUpToken: 'one-time', expiresAt: '2026-12-13T05:02:00Z' } });
  });
  await page.route(`**/api/v1/strategies/${condition.id}/enable`, (route) => {
    enableToken = route.request().headers()['x-step-up-token'] ?? null;
    list = [{ ...condition, enabled: true }];
    return route.fulfill({ json: list[0] });
  });
  await page.goto('/strategies');
  await expect(page.getByRole('heading', { level: 1, name: '자동 주문' })).toBeVisible();
  await expect(page.getByText('아직 자동 주문이 없어요')).toBeVisible();
  const form = page.getByRole('region', { name: '새 자동 주문' });
  await form.getByLabel('종목').fill('005930');
  await form.getByLabel('조건 가격(원)').fill('70000');
  await form.getByLabel('수량(주)').fill('2');
  await form.getByLabel('이름').fill('싸게 사기');
  await form.getByRole('button', { name: '만들기' }).click();
  await expect(form.getByText('"싸게 사기"을(를) 만들었어요', { exact: false })).toBeVisible();
  expect(created).toEqual([{
    name: '싸게 사기', kind: 'PRICE_CONDITION', environment: 'kr-virtual', symbol: '005930',
    params: { trigger: 'PRICE_LTE', triggerPrice: '70000', side: 'BUY', orderType: 'MARKET', quantity: '2' },
  }]);
  const row = page.getByRole('listitem').filter({ hasText: '싸게 사기' });
  await expect(row).toContainText('70,000원 이하가 되면 시장가로 2주 사요');
  await row.getByRole('button', { name: '켜기' }).click();
  await row.getByLabel('켜려면 비밀번호를 다시 입력해 주세요').fill('correct horse battery');
  await row.getByRole('button', { name: '확인하고 켜기' }).click();
  await expect(row).toContainText('켜짐 · 지켜보는 중');
  expect(stepUps).toEqual([{ password: 'correct horse battery', purpose: 'STRATEGY_ENABLE', target: condition.id }]);
  expect(enableToken).toBe('one-time');
});

test('runs say what happened and why a strategy limit turned it off; the kill switch is said once', async ({ page }) => {
  const stopped = { ...condition, name: '모으기', kind: 'REGULAR_BUY', stopReason: 'LIMIT_REACHED', params: { amount: '100000', cycle: 'DAILY' } };
  await page.route('**/api/v1/strategies', (route) =>
    route.fulfill({ json: { strategies: [stopped], killSwitchOn: true, maxPerUser: 20 } }),
  );
  await page.route('**/api/v1/strategies/runs?*', (route) =>
    route.fulfill({
      json: {
        runs: [{ id: 'r1', strategyId: stopped.id, strategyName: '모으기', kind: 'BUY', reason: 'REGULAR_BUY', inputs: {},
          clientOrderId: 'rb-x', orderId: 'o1', orderResult: 'REJECTED', rejectCode: 'STRATEGY_DAILY_COUNT_EXCEEDED',
          createdAt: '2026-12-13T00:05:00Z' }],
      },
    }),
  );
  await page.goto('/strategies');
  await expect(page.getByText('지금은 모든 자동 주문이 멈춰 있어요', { exact: false })).toBeVisible();
  await expect(page.getByText('매일 100,000원어치 사요', { exact: false })).toBeVisible();
  await expect(page.getByText('주문 한도에 닿아 꺼졌어요')).toBeVisible();
  const runs = page.getByRole('region', { name: '실행 기록' });
  await expect(runs).toContainText('매수 주문 · 거절됨 · 정기 매수 날이에요');
  await expect(runs).toContainText('이 전략의 오늘 주문 횟수를 다 써서 꺼졌어요');
});
