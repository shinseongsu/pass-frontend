import { test, expect } from './fixtures';

const accounts = {
  accounts: [
    { accountId: '0193a1b2-7c00-7abc-8def-00000000a001', broker: 'VIRTUAL', environment: 'kr-virtual', market: 'DOMESTIC', currency: 'KRW', orderEnabled: true },
    { accountId: '0193a1b2-7c00-7abc-8def-00000000a002', broker: 'VIRTUAL', environment: 'us-virtual', market: 'OVERSEAS', currency: 'USD', orderEnabled: true },
  ],
  terms: {
    provisional: true,
    openingCash: { DOMESTIC: '10000000', OVERSEAS: '10000' },
    fees: { DOMESTIC: { commissionRate: '0', sellTaxRate: '0' }, OVERSEAS: { commissionRate: '0', sellTaxRate: '0' } },
    settlement: 'IMMEDIATE',
    marketOrderBufferRate: '0.05',
  },
};

const balance = (environment: string, currency: string, cash: string) => ({
  environment,
  currency,
  updatedAt: '2026-12-09T01:00:00Z',
  summary: { valuation: '701000', purchaseAmount: '700000', profit: '1000', profitRate: null, cash, totalAssets: '10001000' },
  holdings: [
    { id: `${environment}-0`, symbol: '005930', name: '005930', exchange: 'KRX', currency, quantity: '10', availableQuantity: '10',
      averagePrice: '70000', currentPrice: '70100', purchaseAmount: '700000', valuation: '701000', profit: '1000', profitRate: '0.14',
      priceChangeRate: null },
  ],
  notices: [],
});

const orders = {
  orders: [
    { orderId: 'o2', symbol: '000660', exchange: 'KRX', side: 'BUY', orderType: 'LIMIT', quantity: '100', limitPrice: '200000',
      status: 'REJECTED', rejectCode: 'INSUFFICIENT_CASH', filledQuantity: '0', averageFillPrice: null, acceptedAt: '2026-12-09T01:02:00Z' },
    { orderId: 'o1', symbol: '005930', exchange: 'KRX', side: 'BUY', orderType: 'LIMIT', quantity: '10', limitPrice: '70000',
      status: 'FILLED', rejectCode: null, filledQuantity: '10', averageFillPrice: '70000', acceptedAt: '2026-12-09T01:00:00Z' },
  ],
};

test('home shows the total, returns against the start and today, and holdings that open the stock screen', async ({ page }) => {
  await page.route('**/api/v1/accounts', (route) => route.fulfill({ json: accounts }));
  await page.route('**/api/v1/accounts/balance?*', (route) => {
    const us = route.request().url().includes('a002');
    return route.fulfill({ json: us ? balance('us-virtual', 'USD', '10000') : balance('kr-virtual', 'KRW', '9300000') });
  });
  await page.route('**/api/v1/accounts/orders?*', (route) => route.fulfill({ json: orders }));
  await page.goto('/');
  const summary = page.getByLabel('가상계좌 요약');
  await expect(summary.getByText('총자산 · 연습용 가상 돈')).toBeVisible();
  await expect(summary.getByText('9,300,000원')).toBeVisible();
  await expect(summary.getByText('+1,000원 (+0.01%)')).toBeVisible();
  // B3: the opening cash is settled, so nothing says 임시값 any more; the rules moved to 내 정보.
  await expect(page.getByText(/임시값/)).toHaveCount(0);
  await expect(summary.getByRole('link', { name: '수익 기록 ›' })).toHaveAttribute('href', '/returns');
  await expect(page.getByLabel('보유 종목').getByRole('link', { name: /005930/ })).toHaveAttribute('href', '/instruments/KRX/005930');
  await page.getByRole('tab', { name: '미국' }).click();
  await expect(summary.getByText('$10,000')).toHaveCount(1);
});

test('an account of another user is never shown: the server answer is shown as an error', async ({ page }) => {
  await page.route('**/api/v1/accounts', (route) => route.fulfill({ json: accounts }));
  await page.route('**/api/v1/accounts/balance?*', (route) =>
    route.fulfill({ status: 404, json: { code: 'ACCOUNT_NOT_FOUND', message: '계좌를 찾을 수 없습니다.', requestId: 't' } }),
  );
  await page.route('**/api/v1/accounts/orders?*', (route) => route.fulfill({ json: { orders: [] } }));
  await page.goto('/');
  await expect(page.getByText('계좌를 찾을 수 없습니다.')).toBeVisible();
});

test('주문 내역 shows trade states and refusals in words, and can show only waiting orders', async ({ page }) => {
  const order = (orderId: string, status: string, rejectCode: string | null) => ({
    orderId, symbol: '005930', exchange: 'KRX', side: 'BUY', orderType: 'LIMIT', quantity: '1', limitPrice: '70000', status,
    rejectCode, filledQuantity: '0', averageFillPrice: null, acceptedAt: '2026-12-09T01:00:00Z',
  });
  await page.route('**/api/v1/accounts', (route) => route.fulfill({ json: accounts }));
  await page.route('**/api/v1/accounts/balance?*', (route) => route.fulfill({ json: balance('kr-virtual', 'KRW', '9300000') }));
  await page.route('**/api/v1/accounts/orders?*', (route) =>
    route.fulfill({ json: { orders: [order('o3', 'UNKNOWN', null), order('o4', 'PARTIALLY_FILLED', null), order('o5', 'REJECTED', 'PRICE_TOO_FAR')] } }),
  );
  await page.route('**/api/v1/notifications?*', (route) => route.fulfill({ json: { notifications: [
    { id: 'n1', templateCode: 'EXECUTION_FILLED', severity: 'INFO', message: '005930 2주 매수 체결 (116,200원)', createdAt: '2026-12-09T01:00:00Z' },
  ] } }));
  await page.goto('/orders');
  const list = page.getByLabel('주문 목록');
  await expect(list.getByText('확인 중')).toBeVisible();
  await expect(list.getByText('일부 체결')).toBeVisible();
  await expect(list.getByText('가격이 현재가와 너무 멀어요 · 현재가 가까이로 바꿔 주세요')).toBeVisible();
  await expect(page.getByLabel('알림').getByText('005930 2주 매수 체결 (116,200원)')).toBeVisible();
  await list.getByRole('tab', { name: '기다리는 중' }).click();
  await expect(list.getByText('거부됨')).toHaveCount(0);
});

test('the old /virtual address lands on the home page, which is the virtual account', async ({ page }) => {
  await page.route('**/api/v1/accounts', (route) => route.fulfill({ json: accounts }));
  await page.route('**/api/v1/accounts/balance?*', (route) => route.fulfill({ json: balance('kr-virtual', 'KRW', '9300000') }));
  await page.route('**/api/v1/accounts/orders?*', (route) => route.fulfill({ json: { orders: [] } }));
  await page.goto('/virtual');
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('link', { name: '홈', exact: true })).toHaveAttribute('aria-current', 'page');
});
