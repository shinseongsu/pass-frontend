import { test, expect, mockSession } from './fixtures';
import { mockAccounts } from './mock-accounts';

test.use({ signedIn: false });

test('a logged-out visitor is sent to login and comes back after logging in', async ({ page }) => {
  let loggedIn = false;
  await page.route('**/api/v1/auth/session', (route) =>
    loggedIn
      ? route.fulfill({
          json: {
            user: { id: 'u1', displayName: '김투자', email: 'a@b.cd', roles: ['USER'] },
            sessionExpiresAt: '2027-01-07T00:00:00Z',
          },
        })
      : route.fulfill({
          status: 401,
          json: { code: 'UNAUTHENTICATED', message: '로그인이 필요합니다.', requestId: 'r1' },
        }),
  );
  const refreshes: string[] = [];
  await page.route('**/api/v1/auth/refresh', (route) => {
    refreshes.push('refresh');
    return route.fulfill({
      status: 401,
      json: { code: 'REFRESH_INVALID', message: '만료', requestId: 'r2' },
    });
  });
  let attempts = 0;
  await page.route('**/api/v1/auth/login', (route) => {
    attempts += 1;
    if (attempts === 1)
      return route.fulfill({
        status: 401,
        json: {
          code: 'INVALID_CREDENTIALS',
          message: '이메일 또는 비밀번호가 맞지 않습니다.',
          requestId: 'trace-1',
        },
      });
    loggedIn = true;
    return route.fulfill({
      json: {
        user: { id: 'u1', displayName: '김투자', email: 'a@b.cd', roles: ['USER'] },
        sessionExpiresAt: '2027-01-07T00:00:00Z',
        accessExpiresAt: '2026-12-08T00:10:00Z',
        newDevice: true,
      },
    });
  });
  await mockAccounts(page);

  await page.goto('/broker');
  await expect(page).toHaveURL(/\/login\?next=%2Fbroker$/);
  expect(refreshes).toHaveLength(1);
  await page.getByLabel('이메일').fill('a@b.cd');
  await page.getByLabel('비밀번호').fill('wrong password');
  await page.getByRole('button', { name: '로그인', exact: true }).click();
  await expect(page.locator('.auth-alert')).toContainText('이메일 또는 비밀번호가 맞지 않습니다.');
  await expect(page.locator('.auth-alert')).toContainText('trace-1');
  await page.getByRole('button', { name: '로그인', exact: true }).click();
  await expect(page).toHaveURL(/\/broker$/);
  await expect(page.getByText('8,638,000원', { exact: true })).toBeVisible();
  await expect(page.locator('.topbar').getByText('김투자')).toBeVisible();
});

test('an unconfirmed address can ask for the mail again from the login page', async ({ page }) => {
  await mockSession(page, false);
  const resent: string[] = [];
  await page.route('**/api/v1/auth/login', (route) =>
    route.fulfill({
      status: 403,
      json: {
        code: 'EMAIL_NOT_VERIFIED',
        message: '이메일 확인을 마친 뒤 로그인할 수 있습니다.',
        requestId: '',
      },
    }),
  );
  await page.route('**/api/v1/auth/email/verify-request', (route) => {
    resent.push(route.request().postDataJSON().email);
    return route.fulfill({ status: 202, json: { status: 'CHECK_EMAIL' } });
  });
  await page.goto('/login');
  await page.getByLabel('이메일').fill('new@example.com');
  await page.getByLabel('비밀번호').fill('correct horse battery');
  await page.getByRole('button', { name: '로그인', exact: true }).click();
  await page.getByRole('button', { name: '확인 메일 다시 받기' }).click();
  await expect(page.getByText('확인 메일을 보냈어요.')).toBeVisible();
  expect(resent).toEqual(['new@example.com']);
});

test('logging out returns to the login page', async ({ page }) => {
  await mockSession(page, true);
  await mockAccounts(page);
  let loggedOut = false;
  await page.route('**/api/v1/auth/logout', (route) => {
    loggedOut = true;
    return route.fulfill({ status: 204 });
  });
  await page.goto('/');
  await page.locator('.topbar').getByRole('button', { name: '로그아웃' }).click();
  await expect(page).toHaveURL(/\/login\?notice=signed-out$/);
  await expect(page.getByText('로그아웃됐어요.')).toBeVisible();
  expect(loggedOut).toBe(true);
});
