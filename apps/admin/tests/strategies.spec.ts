import { test, expect } from '@playwright/test';
import { done, signIn } from './operator';

const strategy = {
  id: '0193a1f2-7c00-7000-8a11-1b2c3d4e5f61', name: '싸게 사기', kind: 'PRICE_CONDITION', environment: 'kr-virtual',
  market: 'DOMESTIC', exchange: 'KRX', symbol: '005930', params: {}, enabled: true, state: 'ACTIVE', stopReason: null,
  nextRunOn: null, ordersToday: 3, createdAt: '2026-12-13T05:00:00Z', version: 1, userId: '01a2b0e0-0000-7000-8000-0000000a11ce',
};

test('operators see every user strategy and turn one off with a reason, no OTP', async ({ page }) => {
  await signIn(page);
  let enabled = true;
  await page.route('**/admin/v1/strategies', (route) =>
    route.fulfill({ json: { strategies: [{ ...strategy, enabled, stopReason: enabled ? null : 'OPERATOR' }], killSwitchOn: false, maxPerUser: 20 } }),
  );
  await page.route('**/admin/v1/strategies/runs', (route) =>
    route.fulfill({
      json: {
        runs: [{ id: 'r1', strategyId: strategy.id, strategyName: '싸게 사기', kind: 'BUY', reason: 'CONDITION_HIT', inputs: {},
          clientOrderId: 'co-x', orderId: 'o1', orderResult: 'REJECTED', rejectCode: 'STRATEGY_DAILY_COUNT_EXCEEDED',
          createdAt: '2026-12-13T05:01:00Z', userId: strategy.userId }],
      },
    }),
  );
  const bodies: unknown[] = [];
  await page.route(`**/admin/v1/strategies/${strategy.id}/disable`, (route) => {
    bodies.push(route.request().postDataJSON());
    enabled = false;
    return route.fulfill(done({ enabled: false }));
  });
  await page.goto('/strategies');
  await expect(page.getByText('준비 중')).toHaveCount(0);
  const row = page.getByRole('row', { name: /싸게 사기/ }).first();
  await expect(row).toContainText('켜짐');
  await expect(row).toContainText('005930');
  await expect(page.getByText('STRATEGY_DAILY_COUNT_EXCEEDED')).toBeVisible();
  await expect(page.getByLabel('OTP 6자리')).toHaveCount(0);
  await row.getByLabel('사유').fill('이상 주문');
  await row.getByRole('button', { name: '끄기' }).click();
  // The list is read again at once: the row now says who turned it off (the form leaves with the button).
  await expect(page.getByRole('row', { name: /싸게 사기/ }).first()).toContainText('운영자가 끔');
  expect(bodies).toEqual([{ reason: '이상 주문' }]);
});
