import { test, expect } from './fixtures';

const samsung = {
  instrumentId: 1000,
  market: 'DOMESTIC',
  exchange: 'KRX',
  symbol: '005930',
  nameKo: '삼성전자',
  nameEn: 'Samsung Electronics',
  type: 'STOCK',
  listed: true,
};

const restQuote = {
  key: 'DOMESTIC:005930',
  market: 'DOMESTIC',
  exchange: null,
  symbol: '005930',
  currency: 'KRW',
  price: '71000',
  prevClose: '71500',
  change: '-500',
  changeRate: '-0.70',
  open: null,
  high: null,
  low: null,
  volume: '1',
  fetchedAt: '2026-12-09T01:00:00Z',
  source: 'KIS_REST',
  sourceId: 'KIS',
  attribution: '한국투자증권 모의투자',
  ageMillis: 1000,
  cached: false,
};

const event = (id: number, name: string, data: object) =>
  `id: s1:${id}\nevent: ${name}\ndata: ${JSON.stringify(data)}\n\n`;

const live = { ...restQuote, price: '72300', change: '800', changeRate: '1.12', tradedAt: null, source: 'KIS_WS' };

async function open(page: import('@playwright/test').Page, stream: string) {
  const puts: unknown[] = [];
  await page.route('**/api/v1/instruments/search?*', (route) => route.fulfill({ json: [samsung] }));
  await page.route('**/api/v1/instruments/KRX/005930', (route) =>
    route.fulfill({
      json: { instrument: { ...samsung, stdCode: null, currency: 'KRW' }, tickBands: [], priceLimit: null },
    }),
  );
  await page.route('**/api/v1/calendar?*', (route) => route.fulfill({ json: [] }));
  await page.route('**/api/v1/market/quotes/**', (route) => route.fulfill({ json: restQuote }));
  await page.route('**/api/v1/market/streams/s1/symbols', (route) => {
    puts.push(route.request().postDataJSON());
    return route.fulfill({
      json: { symbols: [{ market: 'DOMESTIC', symbol: '005930', channel: 'QUOTE', mode: 'REALTIME' }] },
    });
  });
  await page.route('**/api/v1/market/stream', (route) =>
    route.fulfill({ contentType: 'text/event-stream', body: `retry: 600000\n\n${stream}` }),
  );
  await page.goto('/instruments/KRX/005930');
  return puts;
}

test('a pushed price replaces the fetched one and says it is live', async ({ page }) => {
  const ready = event(1, 'ready', { streamId: 's1', resync: true, serverTime: '2026-12-09T01:00:00Z' });
  // The quote arrives after the symbol list was sent (the browser keeps the events of one response in order).
  const puts = await open(page, ready + event(2, 'quote', { ...live, state: 'LIVE', snapshot: false }));
  const block = page.getByLabel('현재가');
  await expect(block.getByText('72,300원')).toBeVisible();
  await expect(page.getByText('가격이 늦게 들어오고 있어요', { exact: false })).toHaveCount(0);
  await expect.poll(() => puts.length).toBeGreaterThan(0);
  expect(puts.at(-1)).toEqual({ symbols: [{ market: 'DOMESTIC', symbol: '005930', channels: ['QUOTE'] }] });
});

test('a symbol the server can no longer confirm is marked, not silently shown as current', async ({ page }) => {
  const stream =
    event(1, 'ready', { streamId: 's1', resync: true, serverTime: '2026-12-09T01:00:00Z' }) +
    event(2, 'quote', { ...live, state: 'LIVE', snapshot: true }) +
    event(3, 'freshness', { key: 'DOMESTIC:005930', market: 'DOMESTIC', symbol: '005930', state: 'STALE' });
  await open(page, stream);
  const block = page.getByLabel('현재가');
  await expect(block.getByText('72,300원')).toBeVisible();
  await expect(block.getByText('가격이 늦게 들어오고 있어요', { exact: false })).toBeVisible();
});

test('a snapshot of a STALE or CLOSED symbol is never shown as live', async ({ page }) => {
  const stream =
    event(1, 'ready', { streamId: 's1', resync: true, serverTime: '2026-12-09T01:00:00Z' }) +
    event(2, 'quote', { ...live, state: 'CLOSED', snapshot: true });
  await open(page, stream);
  const block = page.getByLabel('현재가');
  await expect(block.getByText('72,300원')).toBeVisible();
  await expect(block.getByText('장 마감 가격이에요', { exact: false })).toBeVisible();
  await expect(block.getByText('가격이 늦게 들어오고 있어요', { exact: false })).toHaveCount(0);
});
