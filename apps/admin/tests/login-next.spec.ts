import { test, expect } from '@playwright/test';

const session = {
  operator: { id: 'op-1', loginId: 'ops', displayName: '운영자', roles: ['ADMIN'] },
  sessionExpiresAt: '2026-12-08T08:00:00Z',
  idleExpiresAt: '2026-12-08T00:30:00Z',
};

// 보안 점검 2026-12-09: 로그인 뒤 이동은 이 사이트 안에서만. `/\t/evil`은 브라우저가 `//evil`로 읽는다.
for (const next of ['%2F%09%2Fevil.example', '%2F%5Cevil.example', '%2F%0A%2Fevil.example']) {
  test(`operator login never follows next=${next} to another site`, async ({ page }) => {
    let loggedIn = false;
    await page.route('**/admin/v1/auth/me', (route) =>
      loggedIn
        ? route.fulfill({ json: session })
        : route.fulfill({ status: 401, json: { code: 'UNAUTHENTICATED', message: '-', requestId: 'r' } }),
    );
    await page.route('**/admin/v1/auth/refresh', (route) =>
      route.fulfill({ status: 401, json: { code: 'UNAUTHENTICATED', message: '-', requestId: 'r' } }),
    );
    await page.route('**/admin/v1/auth/login', (route) => {
      loggedIn = true;
      return route.fulfill({ json: session });
    });
    // Never touch a real outside site, even if the redirect were followed.
    await page.route('**://evil.example/**', (route) => route.fulfill({ body: 'evil' }));

    await page.goto(`/login?next=${next}`);
    await page.getByLabel('운영자 ID').fill('ops');
    await page.getByLabel('비밀번호').fill('operator password 1');
    await page.getByLabel('OTP 6자리').fill('654321');
    await page.getByRole('button', { name: '로그인' }).click();
    await expect(page).toHaveURL(/^http:\/\/127\.0\.0\.1:\d+\/$/);
  });
}
