import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';

const coinAccount = '0193a1b2-0000-7000-8000-00000000c001';

/** The coin account (19-d) with 0.001 BTC, Upbit pairs and a BTC price; each piece can be replaced by a test. */
async function coinScreen(page: Page, options: { pairsHidden?: boolean; orders?: unknown[] } = {}) {
  await page.route('**/api/v1/accounts', (route) =>
    route.fulfill({
      json: {
        accounts: [{ accountId: coinAccount, broker: 'VIRTUAL', environment: 'crypto-virtual', market: 'CRYPTO', currency: 'KRW', orderEnabled: true }],
        terms: {
          provisional: false,
          openingCash: { CRYPTO: '10000000' },
          fees: { CRYPTO: { commissionRate: '0.0005', sellTaxRate: '0' } },
          settlement: 'IMMEDIATE',
          marketOrderBufferRate: '0.05',
          minOrderAmount: { CRYPTO: '5000' },
        },
      },
    }),
  );
  await page.route('**/api/v1/accounts/balance?*', (route) =>
    route.fulfill({
      json: {
        environment: 'crypto-virtual', currency: 'KRW', updatedAt: '2026-12-12T15:00:00Z', notices: [],
        summary: { valuation: '63300.12345678', purchaseAmount: '63300', profit: '0.12345678', profitRate: '0', cash: '9936668.35', totalAssets: '9999968.47345678' },
        holdings: [{ id: 'h1', symbol: 'KRW-BTC', name: 'KRW-BTC', exchange: 'UPBIT', currency: 'KRW', quantity: '0.00100000', availableQuantity: '0.001',
          averagePrice: '63300000', currentPrice: '63300123.45678', purchaseAmount: '63300', valuation: '63300.12345678', profit: '0.12345678',
          profitRate: '0', priceChangeRate: null, priceStatus: 'OWNER_ONLY' }],
      },
    }),
  );
  await page.route('**/api/v1/accounts/orders?*', (route) => route.fulfill({ json: { orders: options.orders ?? [] } }));
  await page.route('**/api/v1/market/crypto/pairs', (route) =>
    options.pairsHidden
      ? route.fulfill({ status: 503, json: { code: 'NO_SHAREABLE_SOURCE', message: '지금 보여 드릴 수 있는 시세 출처가 없습니다.', requestId: 't' } })
      : route.fulfill({ json: { attribution: '업비트', pairs: [
          { symbol: 'KRW-BTC', nameKo: '비트코인', nameEn: 'Bitcoin', warning: false, cautions: [] },
          { symbol: 'KRW-XRP', nameKo: '엑스알피(리플)', nameEn: 'XRP', warning: true, cautions: ['PRICE_FLUCTUATIONS'] },
        ] } }),
  );
  await page.route('**/api/v1/market/quotes/CRYPTO/*', (route) =>
    options.pairsHidden
      ? route.fulfill({ status: 503, json: { code: 'NO_SHAREABLE_SOURCE', message: '없음', requestId: 't' } })
      : route.fulfill({ json: { key: 'CRYPTO:KRW-BTC', market: 'CRYPTO', exchange: null, symbol: 'KRW-BTC', currency: 'KRW',
          price: '63300000.00000000', prevClose: '63000000', change: '300000', changeRate: '0.48', open: null, high: null, low: null,
          volume: null, fetchedAt: '2026-12-12T15:00:00Z', source: 'UPBIT_WS', sourceId: 'UPBIT', attribution: '업비트', ageMillis: 0, cached: true } }),
  );
}

test('the coin screen shows won cut below one won, coin units, the change base and the tax line', async ({ page }) => {
  await coinScreen(page);
  await page.goto('/coins');
  await expect(page.getByText('9,999,968원')).toBeVisible();
  await expect(page.getByText('63,300,000원').first()).toBeVisible();
  await expect(page.getByText('업비트 · 오전 9시 대비')).toBeVisible();
  await expect(page.getByText(/0\.001 BTC · 평균/)).toBeVisible();
  await expect(page.getByText('가상자산 소득 과세는 2029-01-01 시행 예정이라 세금을 계산하지 않아요')).toBeVisible();
  await expect(page.getByRole('link', { name: '코인' })).toHaveAttribute('aria-current', 'page');
});

test('a market buy sends the won amount without a quantity, after one confirm', async ({ page }) => {
  await coinScreen(page);
  const sent: Record<string, unknown>[] = [];
  await page.route('**/api/v1/orders', (route) => {
    sent.push(route.request().postDataJSON());
    return route.fulfill({ status: 201, json: { orderId: 'o1', clientOrderId: 'c', accountId: coinAccount, environment: 'crypto-virtual',
      symbol: 'KRW-BTC', side: 'BUY', orderType: 'MARKET', quantity: '0', price: null, amount: '10000', status: 'ACCEPTED', rejectKind: null,
      rejectCode: null, message: null, filledQuantity: '0', avgFillPrice: null, replayed: false } });
  });
  await page.goto('/coins');
  await page.getByRole('tab', { name: '시장가' }).click();
  await page.getByLabel('주문 금액 (원)').fill('4000');
  await expect(page.getByText('최소 주문 금액은 5,000원이에요')).toBeVisible();
  await expect(page.getByRole('button', { name: '매수 주문' })).toBeDisabled();
  await page.getByLabel('주문 금액 (원)').fill('10000');
  await expect(page.getByText('5원')).toBeVisible();
  await page.getByRole('button', { name: '매수 주문' }).click();
  await expect(page.getByText('BTC 10,000원어치를 매수할까요?')).toBeVisible();
  await page.getByRole('button', { name: '매수하기' }).click();
  await expect(page.getByRole('status').filter({ hasText: '주문을 받았어요' })).toBeVisible();
  expect(sent).toHaveLength(1);
  expect(sent[0]).toMatchObject({ environment: 'crypto-virtual', symbol: 'KRW-BTC', exchangeCode: 'UPBIT', orderType: 'MARKET', quantity: '0',
    amount: '10000', price: null, currency: 'KRW' });
});

test('a 유의 coin warns before the order; without Upbit visibility the coin is typed by code', async ({ page }) => {
  await coinScreen(page);
  await page.goto('/coins');
  await page.getByLabel('코인 찾기').fill('리플');
  await page.getByRole('button', { name: /엑스알피/ }).click();
  await expect(page.getByText('유의 종목이에요 · 거래지원이 끝날 수 있어요')).toBeVisible();
  await expect(page.getByText('주의: 가격 급등락')).toBeVisible();

  await coinScreen(page, { pairsHidden: true });
  await page.goto('/coins');
  await expect(page.getByText(/코인 이름 목록은 업비트 약관 때문에/)).toBeVisible();
  await expect(page.getByText(/업비트 시세는 아직 다른 사용자에게 보여 드릴 수 없어요/)).toBeVisible();
  await page.getByLabel('코인 찾기').fill('eth');
  await page.getByRole('button', { name: 'KRW-ETH 보기 ›' }).click();
  await expect(page.getByText('KRW-ETH', { exact: true })).toBeVisible();
});

test('a recent coin order shows what was ordered and how it went on separate lines, with cancel while it waits', async ({ page }) => {
  await coinScreen(page, { orders: [{ orderId: 'o9', clientOrderId: 'c9', symbol: 'KRW-BTC', exchange: 'UPBIT', side: 'BUY', orderType: 'LIMIT',
    quantity: '0.0001', limitPrice: '62633000', status: 'ACCEPTED', rejectCode: null, filledQuantity: '0', averageFillPrice: null,
    acceptedAt: '2026-12-13T12:58:00Z', updatedAt: '2026-12-13T12:58:00Z', orderAmount: null }] });
  await page.goto('/coins');
  const row = page.getByRole('region', { name: '최근 주문' }).getByRole('listitem');
  const head = row.locator('strong');
  const detail = row.locator('.list-row-main > span').first();
  await expect(head).toHaveText('KRW-BTC 매수 · 62,633,000원');
  await expect(detail).toContainText('0.0001 BTC');
  const [a, b] = [await head.boundingBox(), await detail.boundingBox()];
  expect(b!.y).toBeGreaterThan(a!.y + a!.height - 1);
  await expect(row.getByRole('button', { name: '취소' })).toBeVisible();
});
