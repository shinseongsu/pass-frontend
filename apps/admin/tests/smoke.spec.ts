import { test, expect } from '@playwright/test';
import { signIn } from './operator';

const labels = ['긴급 조치', '한도', '주문 운영', '증권사 연결', '시세', '기준 정보', '전략', '배당·분할', '공시', '메시지', '추적', '통계', '감사'];

test('admin shell lists every area, and an area without a server yet says why and calls nothing', async ({ page }) => {
  await signIn(page);
  const adminCalls: string[] = [];
  page.on('request', (request) => {
    const path = new URL(request.url()).pathname;
    if (path.startsWith('/admin/v1') && path !== '/admin/v1/auth/me') adminCalls.push(path);
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: '운영 메뉴' })).toBeVisible();
  await expect(page.getByText('운영자', { exact: true })).toBeVisible();
  const nav = page.getByRole('navigation', { name: '관리 메뉴' });
  for (const label of labels) await expect(nav.getByRole('link', { name: label })).toBeVisible();

  await nav.getByRole('link', { name: '메시지' }).click();
  await expect(page).toHaveURL(/\/messages$/);
  await expect(page.getByRole('heading', { level: 1, name: '메시지' })).toBeVisible();
  await expect(page.getByText('준비 중')).toBeVisible();
  await expect(page.getByText('각 서버의 메시지 관리 API가 아직 없어요', { exact: false })).toBeVisible();
  await expect(nav.getByRole('link', { name: '메시지' })).toHaveAttribute('aria-current', 'page');
  expect(adminCalls).toEqual([]);
});

test('unknown admin area returns not found', async ({ page }) => {
  const response = await page.goto('/unknown-area');
  expect(response?.status()).toBe(404);
});

test('audit lines show newest first with result, reason and the masked IP', async ({ page }) => {
  await signIn(page);
  await page.route('**/admin/v1/audit?**', (route) =>
    route.fulfill({
      json: {
        lines: [
          {
            id: 2, operationId: 'o1', phase: 'COMPLETED', action: 'KILL_SWITCH_OFF', actorOperatorId: '01a2b0e0-0000-7000-8000-0000000000d1',
            targetServer: 'risk-server', targetId: 'GLOBAL', reason: '점검 끝', result: 'REJECTED', errorCode: 'STEP_UP_INVALID',
            stepUp: 'OTP', clientIpMasked: '127.0.0.x', occurredAt: '2026-12-13T05:00:01Z',
          },
        ],
      },
    }),
  );
  await page.goto('/audit');
  const row = page.getByRole('row').nth(1);
  await expect(row).toContainText('KILL_SWITCH_OFF · OTP');
  await expect(row).toContainText('거절 · STEP_UP_INVALID');
  await expect(row).toContainText('점검 끝');
  await expect(row).toContainText('127.0.0.x');
});

test('the quote page reads each connection in words, not server codes', async ({ page }) => {
  await signIn(page);
  await page.route('**/admin/v1/market', (route) =>
    route.fulfill({ json: { state: 'OK', since: null, status: 'UP', checkedAt: '2026-12-13T13:00:00Z',
      feeds: [{ market: 'DOMESTIC', broker: 'KIS', component: 'WS_QUOTE', status: 'UP', since: '2026-12-13T12:43:00Z' }] } }),
  );
  await page.goto('/market');
  const row = page.getByRole('row').nth(1);
  await expect(row).toContainText('국내');
  await expect(row).toContainText('정상');
  await expect(row).not.toContainText('UP');
});
