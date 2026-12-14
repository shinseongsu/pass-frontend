import { test, expect } from './fixtures';

const base = {
  environment: 'kr-virtual', market: 'DOMESTIC', exchange: 'KRX', kind: 'PRICE_CONDITION', state: 'ACTIVE', nextRunOn: null,
  ordersToday: 0, createdAt: '2026-12-13T05:00:00Z', version: 0, symbol: '005930',
  params: { trigger: 'PRICE_LTE', triggerPrice: '70000', side: 'BUY', orderType: 'MARKET', quantity: '2' },
};
const waiting = { ...base, id: '0193a1f2-7c00-7000-8a11-000000000001', name: '다시 시도', enabled: true, stopReason: null, attempt: 1,
  retryOn: '2026-12-14', lastRejectCode: 'MARKET_CLOSED' };
const limited = { ...base, id: '0193a1f2-7c00-7000-8a11-000000000002', name: '쉬는 중', enabled: true, stopReason: null, quoteState: 'LIMITED' };
const refused = { ...base, id: '0193a1f2-7c00-7000-8a11-000000000003', name: '거절', enabled: false, state: 'DONE', stopReason: 'REJECTED',
  lastRejectCode: 'TICK_SIZE_INVALID' };
const off = { ...base, id: '0193a1f2-7c00-7000-8a11-000000000004', name: '소셜로 켜기', enabled: false, stopReason: null };

test('a passing refusal says the next try and why; no quotes and a lasting refusal are said in words (T-1, T-4)', async ({ page }) => {
  await page.route('**/api/v1/strategies', (route) =>
    route.fulfill({ json: { strategies: [waiting, limited, refused], killSwitchOn: false, maxPerUser: 20 } }));
  await page.route('**/api/v1/strategies/runs?*', (route) => route.fulfill({ json: { runs: [] } }));
  await page.goto('/strategies');
  await expect(page.getByText('켜짐 · 12월 14일 장에 다시 시도해요 · 지금은 주문을 받지 않아요')).toBeVisible();
  await expect(page.getByText('켜짐 · 실시간 시세 자리가 모자라 지금은 쉬고 있어요')).toBeVisible();
  await expect(page.getByText('주문이 거절되어 꺼졌어요 · ', { exact: false })).toBeVisible();
});

test('an account without a password turns on by logging in again, and the returned token turns it on once (T-6)', async ({ page }) => {
  const tokens: (string | null)[] = [];
  let list = [off];
  await page.route('**/api/v1/strategies', (route) => route.fulfill({ json: { strategies: list, killSwitchOn: false, maxPerUser: 20 } }));
  await page.route('**/api/v1/strategies/runs?*', (route) => route.fulfill({ json: { runs: [] } }));
  await page.route('**/api/v1/me/login-methods', (route) => route.fulfill({
    json: { email: null, hasPassword: false, identities: [{ provider: 'kakao', linkedAt: '2026-12-01T00:00:00Z', lastLoginAt: null }], available: ['kakao'] },
  }));
  await page.route(`**/api/v1/strategies/${off.id}/enable`, (route) => {
    tokens.push(route.request().headers()['x-step-up-token'] ?? null);
    list = [{ ...off, enabled: true }];
    return route.fulfill({ json: list[0] });
  });
  await page.goto('/strategies');
  const row = page.getByRole('listitem').filter({ hasText: '소셜로 켜기' });
  await row.getByRole('button', { name: '켜기' }).click();
  const link = row.getByRole('link', { name: '카카오로 다시 로그인하고 켜기' });
  await expect(link).toHaveAttribute('href', `/api/v1/auth/oauth/kakao/step-up?purpose=STRATEGY_ENABLE&target=${off.id}&next=%2Fstrategies`);
  await page.goto("about:blank");
  await page.goto(`/strategies#stepUp=one-time&target=${off.id}`);
  await expect(page.getByRole('listitem').filter({ hasText: '소셜로 켜기' })).toContainText('켜짐 · 지켜보는 중');
  expect(tokens).toEqual(['one-time']);
  expect(page.url()).not.toContain('stepUp');
});
