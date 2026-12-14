import { test, expect } from './fixtures';
import { samsung, stockScreen } from './stock-fixture';

const docId = 'DART:20261214000004';
const filing = {
  docId, source: 'DART', title: '현금ㆍ현물배당결정', companyName: '삼성전자(주)', publishedAt: '2026-12-13T15:00:00Z',
  url: 'https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261214000004',
  stocks: [{ market: 'DOMESTIC', symbol: '005930', exchange: 'KRX', name: '삼성전자' }],
};
const graph = {
  stock: { market: 'DOMESTIC', symbol: '005930', name: '삼성전자', exchange: 'KRX' },
  company: { key: '00126380', name: '삼성전자(주)', sectorCode: 'KSIC:264', sectorName: null },
  peers: [{ market: 'DOMESTIC', symbol: '000660', name: 'SK하이닉스', exchange: 'KRX' }],
  documents: [{ docId, title: '현금ㆍ현물배당결정', publishedAt: '2026-12-13T15:00:00Z', symbol: '005930', url: filing.url }],
  peerDocuments: [],
  corporateActions: [{ actionId: 'a1', type: 'SPLIT', status: 'SCHEDULED', recordDate: '2026-12-18', exDate: '2026-12-17',
    effectiveDate: '2026-12-21', payDate: null, ratio: '1:50', cashPerShare: null, currency: 'KRW' }],
};

test('the finder ranks stocks by disclosures when empty and finds disclosures by their words', async ({ page }) => {
  await page.route('**/api/v1/calendar?*', (route) => route.fulfill({ json: [] }));
  await page.route('**/api/v1/instruments/search?*', (route) => route.fulfill({ json: [] }));
  await page.route('**/api/v1/insight/rankings/DISCLOSURES?market=DOMESTIC', (route) => route.fulfill({ json: { code: 'DISCLOSURES',
    market: 'DOMESTIC', windowDays: 7, asOf: '2026-12-14T00:00:00Z', items: [{ rank: 1, market: 'DOMESTIC', symbol: '005930', name: '삼성전자', count: 2 }] } }));
  await page.route('**/api/v1/insight/search?*', (route) => {
    expect(new URL(route.request().url()).searchParams.get('q')).toBe('배당금');
    return route.fulfill({ json: { degraded: false, items: [{ ...filing, snippet: null }, { ...filing, docId: 'EDGAR:1', source: 'EDGAR',
      title: 'Apple Inc. 8-K', stocks: [], snippet: 'cash dividend of $0.26 per share' }] } });
  });
  await page.goto('/instruments');
  const ranking = page.getByRole('region', { name: '공시가 많은 종목' });
  await expect(ranking.getByText('최근 7일 · 국내')).toBeVisible();
  await expect(ranking.getByRole('link', { name: /삼성전자.*2건/ })).toHaveAttribute('href', '/instruments/KRX/005930');
  await page.getByLabel('종목 검색').fill('배당금');
  const results = page.getByRole('region', { name: '공시 검색 결과' });
  await expect(results.getByText('cash dividend of $0.26 per share')).toBeVisible();
  await expect(results.getByText('삼성전자 · 12월 14일 · 금융감독원 DART')).toBeVisible();
  await expect(results.getByRole('link', { name: /현금ㆍ현물배당결정/ })).toHaveAttribute('href', `/disclosures/${encodeURIComponent(docId)}`);
  await expect(ranking).toHaveCount(0);
  // No stock by that name, but disclosures: one quiet line instead of the big empty picture.
  await expect(page.getByText('이름이 맞는 종목은 없어요')).toBeVisible();
  await expect(page.getByText('찾는 종목이 없어요', { exact: false })).toHaveCount(0);
});

test('the stock screen shows its disclosures, the coming split and companies of the same industry', async ({ page }) => {
  await stockScreen(page);
  await page.route('**/api/v1/insight/graph/DOMESTIC/005930', (route) => route.fulfill({ json: { available: true, view: graph } }));
  await page.goto(`/instruments/KRX/${samsung.symbol}`);
  const panel = page.getByRole('region', { name: '공시' });
  await expect(panel.getByRole('heading', { name: '배당·분할 일정' })).toBeVisible();
  await expect(panel.getByText('주식분할 1:50')).toBeVisible();
  await expect(panel.getByText('12월 21일부터 새 가격')).toBeVisible();
  await expect(panel.getByRole('link', { name: /현금ㆍ현물배당결정/ })).toHaveAttribute('href', `/disclosures/${encodeURIComponent(docId)}`);
  await expect(panel.getByRole('link', { name: 'SK하이닉스' })).toHaveAttribute('href', '/instruments/KRX/000660');
});

test('a stock without collected disclosures or with insight down keeps one quiet line', async ({ page }) => {
  await stockScreen(page);
  await page.goto(`/instruments/KRX/${samsung.symbol}`);
  await expect(page.getByRole('region', { name: '공시' }).getByText('아직 모은 공시가 없어요')).toBeVisible();
  await page.route('**/api/v1/insight/graph/DOMESTIC/005930', (route) => route.fulfill({ json: { available: false, view: null } }));
  await page.reload();
  await expect(page.getByText('공시를 불러오지 못했어요 · 잠시 뒤 다시 열어 주세요')).toBeVisible();
});

test('a DART disclosure shows its facts and the DART page, not the text; an EDGAR one shows its text', async ({ page }) => {
  await page.route('**/api/v1/insight/documents/*', (route) => {
    const id = decodeURIComponent(new URL(route.request().url()).pathname.split('/').pop()!);
    if (id === docId) return route.fulfill({ json: { ...filing, body: '', textShown: false } });
    return route.fulfill({ json: { ...filing, docId: id, source: 'EDGAR', title: 'Apple Inc. 8-K (Items 5.03, 9.01)', companyName: 'Apple Inc.',
      url: 'https://www.sec.gov/Archives/edgar/data/320193/000032019326000010/aapl-8k.htm', textShown: true,
      stocks: [{ market: 'OVERSEAS', symbol: 'AAPL', exchange: 'NASD', name: '애플' }], body: 'Apple announced a four-for-one stock split.' } });
  });
  await page.goto(`/disclosures/${encodeURIComponent(docId)}`);
  await expect(page.getByRole('heading', { name: '현금ㆍ현물배당결정' })).toBeVisible();
  await expect(page.getByText('삼성전자(주) · 12월 14일')).toBeVisible();
  await expect(page.getByRole('link', { name: '삼성전자' })).toHaveAttribute('href', '/instruments/KRX/005930');
  await expect(page.getByText('내용은 금융감독원 DART 원문에서 볼 수 있어요')).toBeVisible();
  const source = page.getByRole('link', { name: /금융감독원 DART에서 원문 보기/ });
  await expect(source).toHaveAttribute('href', filing.url);
  await expect(source).toHaveAttribute('rel', 'noopener noreferrer');
  await expect(page.getByText('출처: 금융감독원 DART', { exact: true })).toBeVisible();
  await page.goto(`/disclosures/${encodeURIComponent('EDGAR:0000320193-26-000010')}`);
  await expect(page.getByText('Apple announced a four-for-one stock split.')).toBeVisible();
  await expect(page.getByRole('link', { name: '애플' })).toHaveAttribute('href', '/instruments/NASD/AAPL');
  await expect(page.getByText('출처: 미국 SEC EDGAR · 받은 그대로의 글이에요')).toBeVisible();
});

test('a rule resting on a split day and a price condition ended by a split say so in words (07 A7)', async ({ page }) => {
  const base = { environment: 'kr-virtual', market: 'DOMESTIC', exchange: 'KRX', nextRunOn: null, ordersToday: 0, createdAt: '2026-12-13T05:00:00Z',
    version: 0, symbol: '005930', attempt: 0, retryOn: null, lastRejectCode: null };
  const resting = { ...base, id: '0193a1f2-7c00-7000-8a11-000000000011', name: '분할 날 규칙', kind: 'RULE', state: 'ACTIVE', enabled: true,
    stopReason: null, restingFor: 'SPLIT', params: { conditions: [{ type: 'PRICE_BELOW', price: '80000' }], side: 'BUY', quantity: '1' } };
  const ended = { ...base, id: '0193a1f2-7c00-7000-8a11-000000000012', name: '분할 전 조건', kind: 'PRICE_CONDITION', state: 'DONE',
    enabled: false, stopReason: 'CORPORATE_ACTION', lastRejectCode: 'SPLIT',
    params: { trigger: 'PRICE_LTE', triggerPrice: '70000', side: 'BUY', orderType: 'MARKET', quantity: '2' } };
  const dividend = { ...ended, id: '0193a1f2-7c00-7000-8a11-000000000013', name: '배당락 날 조건', state: 'ACTIVE', enabled: true,
    stopReason: null, lastRejectCode: null, restingFor: 'CASH_DIVIDEND' };
  await page.route('**/api/v1/strategies', (route) =>
    route.fulfill({ json: { strategies: [resting, ended, dividend], killSwitchOn: false, maxPerUser: 20 } }));
  await page.route('**/api/v1/strategies/runs?*', (route) => route.fulfill({ json: { runs: [] } }));
  await page.goto('/strategies');
  await expect(page.getByText('켜짐 · 오늘은 주식분할 반영일이라 쉬어요 · 내일부터 새 가격으로 다시 봐요')).toBeVisible();
  await expect(page.getByText('주식분할·병합으로 가격 기준이 바뀌어 꺼졌어요 · 새 가격으로 다시 만들어 주세요')).toBeVisible();
  await expect(page.getByText('켜짐 · 오늘은 배당락일이라 쉬어요 · 내일 다시 봐요')).toBeVisible();
});
