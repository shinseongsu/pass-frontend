import { test, expect } from '@playwright/test';

const session = {
  operator: { id: 'op-1', loginId: 'ops', displayName: '운영자', roles: ['ADMIN'] },
  sessionExpiresAt: '2026-12-08T08:00:00Z',
  idleExpiresAt: '2026-12-08T00:30:00Z',
};
const unauthenticated = {
  status: 401,
  json: { code: 'UNAUTHENTICATED', message: '로그인이 필요합니다.', requestId: 'r1' },
};

test('console pages send a logged-out visitor to the operator login', async ({ page }) => {
  await page.route('**/admin/v1/auth/me', (route) => route.fulfill(unauthenticated));
  await page.route('**/admin/v1/auth/refresh', (route) => route.fulfill(unauthenticated));
  await page.goto('/orders');
  await expect(page).toHaveURL(/\/login\?next=%2Forders$/);
  await expect(page.getByRole('navigation', { name: '관리 메뉴' })).toHaveCount(0);
});

test('login needs ID, password and a 6-digit code, then returns to the page', async ({ page }) => {
  let loggedIn = false;
  await page.route('**/admin/v1/auth/me', (route) =>
    loggedIn ? route.fulfill({ json: session }) : route.fulfill(unauthenticated),
  );
  await page.route('**/admin/v1/auth/refresh', (route) => route.fulfill(unauthenticated));
  const bodies: unknown[] = [];
  await page.route('**/admin/v1/auth/login', (route) => {
    bodies.push(route.request().postDataJSON());
    if (bodies.length === 1) {
      return route.fulfill({
        status: 401,
        json: {
          code: 'INVALID_CREDENTIALS',
          message: '이메일 또는 비밀번호가 맞지 않습니다.',
          requestId: 't',
        },
      });
    }
    loggedIn = true;
    return route.fulfill({ json: session });
  });

  await page.goto('/login?next=%2Forders');
  const submit = page.getByRole('button', { name: '로그인' });
  await page.getByLabel('운영자 ID').fill('ops');
  await page.getByLabel('비밀번호').fill('operator password 1');
  await page.getByLabel('OTP 6자리').fill('12a34');
  await expect(page.getByLabel('OTP 6자리')).toHaveValue('1234');
  await expect(submit).toBeDisabled();
  await page.getByLabel('OTP 6자리').fill('123456');
  await submit.click();
  await expect(page.locator('form').getByRole('alert')).toContainText('맞지 않습니다');
  // The used code is cleared so a fresh one is typed.
  await expect(page.getByLabel('OTP 6자리')).toHaveValue('');
  await page.getByLabel('OTP 6자리').fill('654321');
  await submit.click();
  await expect(page).toHaveURL(/\/orders$/);
  expect(bodies[1]).toEqual({ loginId: 'ops', password: 'operator password 1', otp: '654321' });

  await page.route('**/admin/v1/auth/logout', (route) => route.fulfill({ status: 204 }));
  await page.getByRole('button', { name: '로그아웃' }).click();
  await expect(page).toHaveURL(/\/login\?notice=signed-out$/);
  await expect(page.getByText('로그아웃되었습니다.')).toBeVisible();
});
