import { test, expect, mockSession } from './fixtures';

const terms = [
  { code: 'SERVICE', version: 'v1', title: '서비스 이용약관', required: true },
  { code: 'PRIVACY', version: 'v1', title: '개인정보 수집·이용 동의', required: true },
];

test.describe('logged out', () => {
  test.use({ signedIn: false });

  test('enabled providers get a button that starts at the server', async ({ page }) => {
    await page.route('**/api/v1/auth/oauth/providers', (route) =>
      route.fulfill({ json: [{ provider: 'kakao' }, { provider: 'google' }] }),
    );
    await page.goto('/login?next=%2Fsettings');
    const kakao = page.getByRole('link', { name: '카카오로 계속하기' });
    await expect(kakao).toHaveAttribute(
      'href',
      '/api/v1/auth/oauth/kakao/authorize?next=%2Fsettings',
    );
    await expect(page.getByRole('link', { name: '구글로 계속하기' })).toBeVisible();
    await expect(page.getByRole('link', { name: '네이버로 계속하기' })).toHaveCount(0);
  });

  test('a first social login finishes with a name and the terms', async ({ page }) => {
    await page.route('**/api/v1/auth/oauth/pending', (route) =>
      route.fulfill({ json: { provider: 'kakao', name: '카카오사용자', email: 'k@example.com' } }),
    );
    await page.route('**/api/v1/auth/terms', (route) => route.fulfill({ json: terms }));
    const bodies: unknown[] = [];
    await page.route('**/api/v1/auth/oauth/complete', (route) => {
      bodies.push(route.request().postDataJSON());
      return route.fulfill({ json: {} });
    });
    await page.goto('/signup/social?provider=kakao&next=%2Fsettings');
    await expect(page.getByRole('heading', { name: '카카오 계정으로 가입' })).toBeVisible();
    await expect(page.getByLabel('이름')).toHaveValue('카카오사용자');
    await page.getByText('모두 동의').click();
    await page.getByRole('button', { name: '동의하고 시작하기' }).click();
    await expect(page).toHaveURL(/\/settings$/);
    expect(bodies[0]).toMatchObject({
      displayName: '카카오사용자',
      agreements: [
        { code: 'SERVICE', agreed: true },
        { code: 'PRIVACY', agreed: true },
      ],
    });
  });

  test('an expired social sign-up says to start again', async ({ page }) => {
    await page.route('**/api/v1/auth/oauth/pending', (route) =>
      route.fulfill({
        status: 401,
        json: { code: 'SIGNUP_EXPIRED', message: '만료', requestId: '' },
      }),
    );
    await page.goto('/signup/social?provider=kakao');
    await expect(page.getByRole('heading', { name: '가입 시간이 지났어요' })).toBeVisible();
  });
});

test('settings protect the last login method and withdraw with the password', async ({ page }) => {
  await mockSession(page, true);
  let methods = {
    email: 'investor@example.com',
    hasPassword: false,
    identities: [{ provider: 'kakao', linkedAt: '2026-12-08T00:00:00Z', lastLoginAt: null }],
    available: ['kakao', 'google'],
  };
  await page.route('**/api/v1/me/login-methods', (route) => route.fulfill({ json: methods }));
  const sent: unknown[] = [];
  await page.route('**/api/v1/me', (route) => {
    sent.push(route.request().postDataJSON());
    return route.fulfill({ status: 204 });
  });
  await page.goto('/settings?linked=kakao');
  await expect(page.getByText('카카오 계정을 연결했어요.')).toBeVisible();
  await expect(page.getByRole('button', { name: '해제' })).toBeDisabled();
  await expect(page.getByRole('link', { name: '연결하기' })).toHaveAttribute(
    'href',
    '/api/v1/auth/oauth/google/link',
  );
  await expect(page.getByRole('heading', { name: '비밀번호 변경' })).toHaveCount(0);

  methods = { ...methods, hasPassword: true };
  await page.reload();
  await expect(page.getByRole('button', { name: '해제' })).toBeEnabled();
  const leave = page.getByRole('button', { name: '탈퇴하기' });
  await page.getByLabel('비밀번호 확인').fill('correct horse battery');
  await expect(leave).toBeDisabled();
  await page.getByText('위 내용을 확인했고 탈퇴합니다').click();
  await leave.click();
  await expect(page).toHaveURL(/\/login\?notice=withdrawn$/);
  expect(sent).toEqual([{ password: 'correct horse battery' }]);
});
