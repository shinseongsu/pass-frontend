import { test, expect } from './fixtures';
import { accounts, balance } from './stock-fixture';

const entry = (over: object) => ({
  actionId: 'a1', actionType: 'CASH_DIVIDEND', status: 'PAID', symbol: '005930', exchange: 'KRX', currency: 'KRW',
  quantityBefore: '10', quantityAfter: null, cashPerShare: '361', grossAmount: '3610', taxAmount: '550', netAmount: '3060',
  fractionCash: null, averagePriceAfter: null, payDate: '2026-12-14', createdAt: '2026-12-14T00:00:00Z', paidAt: '2026-12-14T00:01:00Z',
  ...over,
});

test('주문 내역 shows dividends and splits in plain words, and the notification beside them', async ({ page }) => {
  await page.route('**/api/v1/accounts', (route) => route.fulfill({ json: accounts }));
  await page.route('**/api/v1/accounts/balance?*', (route) => route.fulfill({ json: balance('9300000') }));
  await page.route('**/api/v1/accounts/orders?*', (route) => route.fulfill({ json: { orders: [] } }));
  await page.route('**/api/v1/accounts/corporate-actions?*', (route) =>
    route.fulfill({
      json: {
        entries: [
          entry({}),
          entry({ actionId: 'a2', status: 'ENTITLED', payDate: '2027-04-20', paidAt: null }),
          entry({ actionId: 'a3', actionType: 'REVERSE_SPLIT', status: 'ADJUSTED', symbol: '035720', quantityBefore: '7', quantityAfter: '1',
            cashPerShare: null, netAmount: null, taxAmount: null, fractionCash: '60000', averagePriceAfter: '150000', paidAt: null }),
        ],
      },
    }),
  );
  await page.route('**/api/v1/notifications?*', (route) => route.fulfill({ json: { notifications: [
    { id: 'n1', templateCode: 'CA_DIVIDEND', severity: 'INFO', message: '삼성전자(005930) 배당금 3,060원 입금 (세금 550원 원천징수)', createdAt: '2026-12-14T00:01:00Z' },
  ] } }));
  await page.goto('/orders');
  const rights = page.getByRole('region', { name: '배당·분할' });
  await expect(rights.getByText('005930 배당금 입금')).toBeVisible();
  await expect(rights.getByText('+3,060원')).toBeVisible();
  await expect(rights.getByText('주당 361원 × 10주 · 세금 550원 원천징수')).toBeVisible();
  await expect(rights.getByText('3,060원 예정')).toBeVisible();
  await expect(rights.getByText('4월 20일 입금 예정', { exact: false })).toBeVisible();
  await expect(rights.getByText('035720 주식병합 반영')).toBeVisible();
  await expect(rights.getByText('7주 → 1주')).toBeVisible();
  await expect(rights.getByText('평균단가 150,000원 · 1주 미만 60,000원 입금')).toBeVisible();
  await expect(page.getByText('삼성전자(005930) 배당금 3,060원 입금 (세금 550원 원천징수)')).toBeVisible();
});

test('with no dividends or splits the section is not there', async ({ page }) => {
  await page.route('**/api/v1/accounts', (route) => route.fulfill({ json: accounts }));
  await page.route('**/api/v1/accounts/balance?*', (route) => route.fulfill({ json: balance('9300000') }));
  await page.route('**/api/v1/accounts/orders?*', (route) => route.fulfill({ json: { orders: [] } }));
  await page.goto('/orders');
  await expect(page.getByRole('heading', { name: '주문 내역' })).toBeVisible();
  await expect(page.getByRole('region', { name: '배당·분할' })).toHaveCount(0);
});
