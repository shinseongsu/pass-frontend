import { test, expect } from './fixtures';
import { quote, stockScreen } from './stock-fixture';

test('the stock screen shows the price large, the change from yesterday and folded details with the source', async ({ page }) => {
  await stockScreen(page);
  await page.goto('/instruments/KRX/005930');
  const head = page.getByLabel('현재가');
  await expect(head.getByRole('heading', { name: '삼성전자' })).toBeVisible();
  await expect(head.getByText('71,000원')).toBeVisible();
  await expect(head.getByText('어제보다 +1,000원 (+1.43%)')).toBeVisible();
  await expect(page.getByLabel('내 보유').getByText('평균 매수가 70,000원 · 매도 가능 10주')).toBeVisible();
  // D-1: the owner-only price moved from the home row to here, with the same words.
  await expect(page.getByLabel('내 보유').getByText('현재가 71,000원 (내 계좌에만 표시)')).toBeVisible();
  await page.getByText('자세히').click();
  await expect(page.getByText('어제 가격의 ±30%')).toBeVisible();
  await expect(page.getByText('100원 (이 가격대)')).toBeVisible();
  await expect(page.getByText('출처: 한국투자증권 모의투자')).toBeVisible();
});

test('an overseas symbol is asked as <exchange>.<ticker>', async ({ page }) => {
  const asked: string[] = [];
  await stockScreen(page);
  await page.route('**/api/v1/instruments/NASD/AAPL', (route) => route.fulfill({ status: 404, json: { code: 'NOT_FOUND', message: '없음', requestId: 't' } }));
  await page.route('**/api/v1/market/quotes/**', (route) => {
    asked.push(new URL(route.request().url()).pathname);
    return route.fulfill({ json: { ...quote, market: 'OVERSEAS', symbol: 'AAPL', currency: 'USD', price: '189.45', change: '-0.55', changeRate: '-0.29' } });
  });
  await page.goto('/instruments/NASD/AAPL');
  await expect(page.getByLabel('현재가').getByText('US$189.45')).toBeVisible();
  expect(asked[0]).toBe('/api/v1/market/quotes/OVERSEAS/NASD.AAPL');
});

test('when no source can answer, the screen says so instead of showing a price', async ({ page }) => {
  await stockScreen(page);
  await page.route('**/api/v1/market/quotes/**', (route) =>
    route.fulfill({ status: 503, json: { code: 'QUOTE_UNAVAILABLE', message: '값을 받지 못했습니다.', requestId: 'abc' } }),
  );
  await page.goto('/instruments/KRX/005930');
  await expect(page.getByText('아직 가격을 받지 못했어요 · 잠시 뒤 다시 확인해 주세요')).toBeVisible();
});

test('a regular session today gives one line with the close (A8)', async ({ page }) => {
  await stockScreen(page);
  const now = Date.now();
  const session = { session: 'REGULAR', opensAt: new Date(now - 3_600_000).toISOString(),
    closesAt: '2099-01-01T06:30:00Z', opensAtLocal: '', closesAtLocal: '' };
  await page.route('**/api/v1/calendar?*', (route) =>
    route.fulfill({ json: [{ market: 'DOMESTIC', tradeDate: '', tradingDay: true, earlyClose: false, source: 'FILE', dst: false, sessions: [session] }] }),
  );
  await page.goto('/instruments/KRX/005930');
  await expect(page.getByText('장 중 · 15:30 마감')).toBeVisible();
});

test('closing call auction: MarketNow turns the line into "마감 동시호가 중"', async ({ page }) => {
  await stockScreen(page);
  const now = Date.now();
  await page.route('**/api/v1/calendar/now?*', (route) =>
    route.fulfill({ json: { market: 'DOMESTIC', tradeDate: '', tradingDay: true, session: 'REGULAR', at: new Date(now).toISOString(),
      closesAt: '2099-01-01T06:30:00Z', nextOpenAt: null, closingAuctionStartsAt: new Date(now - 60_000).toISOString() } }),
  );
  await page.goto('/instruments/KRX/005930');
  await expect(page.getByText('마감 동시호가 중 · 15:30에 체결')).toBeVisible();
});

test('a whole quote-feed outage puts one strip on top (B9); a closed market locks the order with the next open', async ({ page }) => {
  await stockScreen(page);
  await page.route('**/api/v1/market/health', (route) => route.fulfill({ json: { state: 'DOWN', since: null } }));
  await page.route('**/api/v1/calendar/now?*', (route) =>
    route.fulfill({ json: { market: 'DOMESTIC', tradeDate: '', tradingDay: false, session: null, at: new Date().toISOString(),
      closesAt: null, nextOpenAt: '2099-01-05T00:00:00Z', closingAuctionStartsAt: null } }),
  );
  await page.goto('/instruments/KRX/005930');
  await expect(page.getByText('지금 시세를 받지 못하고 있어요 · 가격이 멈춰 있을 수 있어요')).toBeVisible();
  await expect(page.getByText('장이 끝났어요 · 1월 5일(월) 09:00부터 주문할 수 있어요')).toBeVisible();
});
