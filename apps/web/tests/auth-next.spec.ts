import { test, expect } from './fixtures';
import { mockAccounts } from './mock-accounts';

test.use({ signedIn: false });

// 보안 점검 2026-12-09: 로그인 뒤 이동은 이 사이트 안에서만. `/\t/evil`은 브라우저가 `//evil`로 읽는다.
for (const next of ['%2F%09%2Fevil.example', '%2F%5Cevil.example', '%2F%0A%2Fevil.example']) {
  test(`login never follows next=${next} to another site`, async ({ page }) => {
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
    await page.route('**/api/v1/auth/login', (route) => {
      loggedIn = true;
      return route.fulfill({
        json: {
          user: { id: 'u1', displayName: '김투자', email: 'a@b.cd', roles: ['USER'] },
          sessionExpiresAt: '2027-01-07T00:00:00Z',
          accessExpiresAt: '2026-12-08T00:10:00Z',
          newDevice: false,
        },
      });
    });
    await mockAccounts(page);
    // Never touch a real outside site, even if the redirect were followed.
    await page.route('**://evil.example/**', (route) => route.fulfill({ body: 'evil' }));

    await page.goto(`/login?next=${next}`);
    await page.getByLabel('이메일').fill('a@b.cd');
    await page.getByLabel('비밀번호').fill('correct horse battery');
    await page.getByRole('button', { name: '로그인', exact: true }).click();
    await expect(page).toHaveURL(/^http:\/\/127\.0\.0\.1:\d+\/$/);
  });
}
