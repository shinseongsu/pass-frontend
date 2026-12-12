import { test, expect } from '@playwright/test';

const labels = [
  '긴급 조치',
  '한도',
  '주문 운영',
  '증권사 연결',
  '시세',
  '기준 정보',
  '전략',
  '메시지',
  '추적',
  '통계',
  '감사',
];

const operator = {
  operator: { id: 'op-1', loginId: 'ops', displayName: '운영자', roles: ['ADMIN'] },
  sessionExpiresAt: '2026-12-08T08:00:00Z',
  idleExpiresAt: '2026-12-08T00:30:00Z',
};

test('admin shell lists every area and each page is marked as not ready', async ({ page }) => {
  await page.route('**/admin/v1/auth/me', (route) => route.fulfill({ json: operator }));
  const adminCalls: string[] = [];
  page.on('request', (request) => {
    const path = new URL(request.url()).pathname;
    // Only the login check may be called; no admin feature API is wired yet.
    if (path.startsWith('/admin/v1') && path !== '/admin/v1/auth/me')
      adminCalls.push(request.url());
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: '운영 메뉴' })).toBeVisible();
  await expect(page.getByText('운영자', { exact: true })).toBeVisible();
  const nav = page.getByRole('navigation', { name: '관리 메뉴' });
  for (const label of labels) await expect(nav.getByRole('link', { name: label })).toBeVisible();

  await nav.getByRole('link', { name: '주문 운영' }).click();
  await expect(page).toHaveURL(/\/orders$/);
  await expect(page.getByRole('heading', { level: 1, name: '주문 운영' })).toBeVisible();
  await expect(page.getByText('준비 중')).toBeVisible();
  await page.getByText('연결할 관리자 API').click();
  await expect(page.getByText('GET /admin/v1/orders/unknown')).toBeVisible();
  await expect(nav.getByRole('link', { name: '주문 운영' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  expect(adminCalls).toEqual([]);
});

test('unknown admin area returns not found', async ({ page }) => {
  const response = await page.goto('/unknown-area');
  expect(response?.status()).toBe(404);
});
