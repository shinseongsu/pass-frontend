import { test, expect } from './fixtures';

const account = { accountId: '0193a1b2-7c00-7abc-8def-00000000a001', broker: 'VIRTUAL', environment: 'kr-virtual', market: 'DOMESTIC', currency: 'KRW', orderEnabled: true };
const terms = { provisional: false, openingCash: { DOMESTIC: '10000000' }, fees: {}, settlement: 'IMMEDIATE', marketOrderBufferRate: '0.05' };
const balance = {
  environment: 'kr-virtual',
  currency: 'KRW',
  updatedAt: '2026-12-09T01:00:00Z',
  summary: { valuation: '700000', purchaseAmount: '700000', profit: '0', profitRate: null, cash: '9300000', totalAssets: '10000000' },
  holdings: [
    { id: 'kr-virtual-0', symbol: '005930', name: '005930', exchange: 'KRX', currency: 'KRW', quantity: '10', availableQuantity: '10',
      averagePrice: '70000', currentPrice: '70000', purchaseAmount: '700000', valuation: '700000', profit: '0', profitRate: '0',
      priceChangeRate: null },
  ],
  notices: [],
};
const valuation = { symbol: '005930', currentPrice: '72000', valuation: '720000', profit: '20000', profitRate: '2.86',
  priceChangeRate: null, priceStatus: 'OWNER_ONLY', tradedAt: '2026-12-09T01:00:05Z' };
const sse = (event: string, data: unknown) => `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;

test('the account stream revalues a holding and the totals, and the daily closes are listed', async ({ page }) => {
  await page.route('**/api/v1/accounts', (route) => route.fulfill({ json: { accounts: [account], terms } }));
  await page.route('**/api/v1/accounts/balance?*', (route) => route.fulfill({ json: balance }));
  await page.route('**/api/v1/accounts/orders?*', (route) => route.fulfill({ json: { orders: [] } }));
  await page.route('**/api/v1/accounts/stream?*', (route) =>
    route.fulfill({
      contentType: 'text/event-stream',
      body: 'retry: 600000\n\n' + sse('snapshot', balance) + sse('status', { status: 'LIVE' }) + sse('valuation', valuation),
    }),
  );
  await page.route('**/api/v1/accounts/daily?*', (route) =>
    route.fulfill({
      json: {
        closes: [
          { tradeDate: '2026-12-07', market: 'DOMESTIC', currency: 'KRW', cash: '10000000', valuation: '0', totalAssets: '10000000',
            realizedPnl: null, realizedPnlEstimated: false, unrealizedPnl: '0' },
          { tradeDate: '2026-12-08', market: 'DOMESTIC', currency: 'KRW', cash: '9300000', valuation: '701000', totalAssets: '10001000',
            realizedPnl: '-200', realizedPnlEstimated: true, unrealizedPnl: '1000' },
        ],
      },
    }),
  );
  await page.goto('/');
  const holdings = page.getByLabel('보유 종목');
  // The stream's new value reaches the row; the owner-only price is said once above the list (D-1).
  await expect(holdings.getByText('720,000원', { exact: true })).toBeVisible();
  await expect(holdings.getByText('+20,000원 (+2.86%)')).toBeVisible();
  await expect(holdings.getByText(/현재가는 내 계좌에만 보여요/)).toBeVisible();
  await expect(page.getByLabel('가상계좌 요약').getByText('10,020,000원')).toBeVisible();
  await page.getByRole('link', { name: '수익 기록 ›' }).click();
  await expect(page.getByRole('heading', { name: '수익 기록' })).toBeVisible();
  await expect(page.getByRole('img', { name: /총자산/ })).toBeVisible();
  const daily = page.getByLabel('장 마감 기록');
  await expect(daily.getByRole('listitem').first()).toContainText('2026-12-08');
  await expect(daily.getByRole('listitem').first()).toContainText('+1,000원');
  await expect(daily.getByText('계산값')).toBeVisible();
  await expect(daily.getByRole('listitem').nth(1)).toContainText('—');
});
