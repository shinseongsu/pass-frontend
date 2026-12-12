import { test, expect } from './fixtures';
import { samsung } from './stock-fixture';

test('instrument search lists matches that open the stock screen, and says when the index is down', async ({ page }) => {
  const queries: string[] = [];
  await page.route('**/api/v1/instruments/search?*', (route) => {
    const q = new URL(route.request().url()).searchParams.get('q')!;
    queries.push(q);
    return route.fulfill({ json: [samsung], headers: q === '삼성' ? { 'X-Search-Degraded': 'true' } : {} });
  });
  await page.route('**/api/v1/calendar?*', (route) => route.fulfill({ json: [] }));
  await page.goto('/instruments');
  await expect(page.getByLabel('장 상태').getByText('국내')).toBeVisible();
  await page.getByLabel('종목 검색').fill('ㅅㅅㅈㅈ');
  await expect(page.getByRole('link', { name: /삼성전자/ })).toHaveAttribute('href', '/instruments/KRX/005930');
  await page.getByLabel('종목 검색').fill('삼성');
  await expect(page.getByText('지금은 이름 앞부분으로만 찾을 수 있어요')).toBeVisible();
  // Typing pauses are waited for: one request per settled query, not per key.
  expect(queries).toEqual(['ㅅㅅㅈㅈ', '삼성']);
});

// 보안 점검 9회차 S-26: the address is the user's input, so `..`, `/` or `?` in it must not reach another API path.
test('the stock screen sends its address parts only inside the instrument path', async ({ page }) => {
  const paths: string[] = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.pathname.startsWith('/api/')) paths.push(url.pathname + url.search);
  });
  await page.route(/\/api\/v1\/(instruments|market\/quotes)\//, (route) => route.fulfill({ status: 404, json: { code: 'NOT_FOUND', message: '없음' } }));
  await page.goto('/instruments/..%2F..%2Fprobe%3Fa%3D/005930');
  await expect.poll(() => paths.some((p) => p.includes('005930'))).toBe(true);
  const inside = (p: string) => p.startsWith('/api/v1/instruments/..%2F') || p.startsWith('/api/v1/market/quotes/');
  expect(paths.filter((p) => p.includes('PROBE') && !inside(p))).toEqual([]);
});
