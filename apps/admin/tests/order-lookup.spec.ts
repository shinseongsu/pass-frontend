import { test, expect } from '@playwright/test';
import { signIn } from './operator';

const orderId = '01a2b0e0-3333-7000-8000-00000000c001';
const userId = '01a2b0e0-1111-7000-8000-00000000a002';
const strategyId = '0193a1f2-7c00-7000-8a11-1b2c3d4e5f61';
const order = {
  orderId, clientOrderId: 'co-1', accountId: '01a2b0e0-2222-7000-8000-00000000b001', environment: 'kr-virtual', symbol: '005930',
  exchangeCode: 'KRX', side: 'BUY', orderType: 'LIMIT', quantity: '10', price: '70000', status: 'REJECTED', version: 3,
  brokerOrderNo: null, rejectKind: 'RISK_REJECTED', rejectCode: 'DAILY_COUNT_EXCEEDED', message: '주문 전 검사에서 거부되었습니다.',
  filledQuantity: '0', avgFillPrice: null, closeReason: null, replayed: false, createdAt: '2026-12-14T01:00:00Z', amount: null,
};
const row = { order, userId, market: 'DOMESTIC', currency: 'KRW', source: `strategy:${strategyId}`, strategyId, updatedAt: '2026-12-14T01:00:01Z' };

test('every order is searched over the last 7 days by default and one opens with its events', async ({ page }) => {
  await signIn(page);
  const queries: URLSearchParams[] = [];
  await page.route((url) => url.pathname === '/admin/v1/orders', (route) => {
    const query = new URL(route.request().url()).searchParams;
    queries.push(query);
    const orders = query.get('symbol') === '000000' ? [] : [row];
    return route.fulfill({ json: { readId: 'r1', orders, nextCursor: null } });
  });
  await page.route((url) => url.pathname === `/admin/v1/orders/${orderId}`, (route) =>
    route.fulfill({
      json: {
        readId: 'r2', row,
        events: [
          { version: 1, type: 'trade.order.created', from: null, to: 'CREATED', cause: 'API', rejectKind: null, rejectCode: null,
            attention: null, traceId: 'a1b2c3', at: '2026-12-14T01:00:00Z' },
          { version: 2, type: 'trade.order.rejected', from: 'CREATED', to: 'REJECTED', cause: 'API', rejectKind: 'RISK_REJECTED',
            rejectCode: 'DAILY_COUNT_EXCEEDED', attention: null, traceId: 'a1b2c3', at: '2026-12-14T01:00:01Z' },
        ],
        fills: [],
      },
    }),
  );
  await page.goto('/order-lookup');
  await page.getByLabel('조회 사유').fill('주문 거절 문의');
  await page.getByRole('button', { name: '정하기' }).click();
  await page.getByRole('button', { name: '찾기' }).click();
  const line = page.getByRole('row', { name: /005930/ });
  await expect(line).toContainText('거절');
  await expect(line).toContainText('전략');
  const first = queries[0];
  expect(first.get('reason')).toBe('주문 거절 문의');
  expect(first.get('from')).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  expect(first.get('to')).toMatch(/^\d{4}-\d{2}-\d{2}$/);

  await line.getByRole('button').click();
  const detail = page.getByRole('region', { name: '주문 상세' });
  await expect(detail).toContainText('주문 전 검사에서 거부되었습니다.');
  await expect(detail).toContainText('DAILY_COUNT_EXCEEDED');
  await expect(detail).toContainText(`전략 ${strategyId}`);
  await expect(detail).toContainText('체결이 없어요');

  await page.getByLabel('종목').fill('000000');
  await page.getByRole('button', { name: '찾기' }).click();
  await expect(page.getByText('이 조건의 주문이 없어요')).toBeVisible();
});

test('a member page link shows only that member strategies', async ({ page }) => {
  await signIn(page);
  const strategy = (id: string, owner: string, name: string) => ({
    id, name, kind: 'PRICE_CONDITION', environment: 'kr-virtual', market: 'DOMESTIC', exchange: 'KRX', symbol: '005930', params: {},
    enabled: false, state: 'ACTIVE', stopReason: 'USER', nextRunOn: null, ordersToday: 0, createdAt: '2026-12-13T05:00:00Z', version: 1,
    userId: owner,
  });
  await page.route('**/admin/v1/strategies', (route) =>
    route.fulfill({
      json: { strategies: [strategy(strategyId, userId, '보라 전략'), strategy(orderId, orderId, '남의 전략')], killSwitchOn: false, maxPerUser: 20 },
    }),
  );
  await page.route('**/admin/v1/strategies/runs', (route) => route.fulfill({ json: { runs: [] } }));
  await page.goto(`/strategies?user=${userId}`);
  await expect(page.getByText('보라 전략')).toBeVisible();
  await expect(page.getByText('남의 전략')).toHaveCount(0);
  await expect(page.getByRole('link', { name: '모두 보기' })).toHaveAttribute('href', '/strategies');
});
