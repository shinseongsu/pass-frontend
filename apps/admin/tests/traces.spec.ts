import { test, expect } from '@playwright/test';
import { signIn } from './operator';

const traceId = '4bf92f3577b34da6a3ce929d0e0e4736';

test('the trace area opens HyperDX with one trace ID, and refuses other shapes (15단계)', async ({ page }) => {
  await signIn(page);
  await page.route('**/admin/v1/links', (route) => route.fulfill({ json: { links: { hyperdx: 'http://127.0.0.1:18086' } } }));
  await page.goto('/traces');
  const area = page.getByRole('region', { name: '추적 찾기' });
  await expect(page.getByText('준비 중')).toHaveCount(0);
  const field = area.getByLabel('추적 ID(32자) 또는 주문 ID');
  await field.fill(`  ${traceId.toUpperCase()} `);
  const open = area.getByRole('link', { name: /HyperDX에서 추적 보기/ });
  const href = new URL((await open.getAttribute('href')) ?? '');
  expect(href.origin + href.pathname).toBe('http://127.0.0.1:18086/search');
  expect(href.searchParams.get('where')).toBe(`TraceId = '${traceId}'`);
  expect(href.searchParams.get('whereLanguage')).toBe('sql');
  expect(href.searchParams.get('isLive')).toBe('false');
  await field.fill(`${traceId}' OR 1=1`);
  await expect(area.getByText('추적 ID나 주문 ID 모양이 아니에요')).toBeVisible();
  await expect(area.getByRole('link')).toHaveCount(0);
});

test('an order ID searches the lines that name it, and a missing HyperDX address is said plainly', async ({ page }) => {
  await signIn(page);
  await page.route('**/admin/v1/links', (route) => route.fulfill({ json: { links: { hyperdx: 'http://127.0.0.1:18086/' } } }));
  await page.goto('/traces');
  const area = page.getByRole('region', { name: '추적 찾기' });
  await area.getByLabel('추적 ID(32자) 또는 주문 ID').fill('01a2a0e1-0000-7000-8000-000000000001');
  const href = new URL((await area.getByRole('link', { name: /주문 로그 보기/ }).getAttribute('href')) ?? '');
  expect(href.searchParams.get('where')).toContain("positionCaseInsensitive(Body, '01a2a0e1-0000-7000-8000-000000000001')");
  await page.unroute('**/admin/v1/links');
  await page.route('**/admin/v1/links', (route) => route.fulfill({ json: { links: { grafana: 'http://127.0.0.1:3001' } } }));
  await page.reload();
  await expect(page.getByText('HyperDX 주소가 설정되지 않았어요', { exact: false })).toBeVisible();
});

test('the stats area names HyperDX and Flink (15단계)', async ({ page }) => {
  await signIn(page);
  await page.route('**/admin/v1/links', (route) =>
    route.fulfill({ json: { links: { hyperdx: 'http://127.0.0.1:18086', flink: 'http://127.0.0.1:18081' } } }),
  );
  await page.goto('/stats');
  const tools = page.getByRole('region', { name: '운영 도구' });
  await expect(tools.getByText('HyperDX 서버 로그')).toBeVisible();
  await expect(tools.getByText('Flink 실시간 작업')).toBeVisible();
});
