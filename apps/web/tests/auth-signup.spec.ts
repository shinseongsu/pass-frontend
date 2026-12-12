import { test, expect } from './fixtures';

test.use({ signedIn: false });

const terms = [
  { code: 'SERVICE', version: 'v1', title: '서비스 이용약관', required: true },
  { code: 'PRIVACY', version: 'v1', title: '개인정보 수집·이용 동의', required: true },
  { code: 'MARKETING', version: 'v1', title: '이벤트·혜택 알림 받기', required: false },
];

test('sign-up needs the required terms and ends with "check your mail"', async ({ page }) => {
  const bodies: unknown[] = [];
  await page.route('**/api/v1/auth/terms', (route) => route.fulfill({ json: terms }));
  await page.route('**/api/v1/auth/signup', (route) => {
    bodies.push(route.request().postDataJSON());
    return route.fulfill({ status: 202, json: { status: 'CHECK_EMAIL' } });
  });
  await page.goto('/signup');
  await page.getByLabel('이메일').fill('me@example.com');
  await page.getByLabel('이름').fill('나');
  await page.getByLabel('비밀번호').fill('correct horse battery');
  const submit = page.getByRole('button', { name: '가입하기' });
  await expect(submit).toBeDisabled();
  await page.getByText('서비스 이용약관').click();
  await page.getByText('개인정보 수집·이용 동의').click();
  await expect(submit).toBeEnabled();
  await submit.click();
  await expect(page.getByRole('heading', { name: '메일을 확인해 주세요' })).toBeVisible();
  expect(bodies[0]).toMatchObject({
    email: 'me@example.com',
    agreements: [
      { code: 'SERVICE', version: 'v1', agreed: true },
      { code: 'PRIVACY', version: 'v1', agreed: true },
      { code: 'MARKETING', version: 'v1', agreed: false },
    ],
  });
});

test('the mail link confirms only on a click, and a used link offers a new one', async ({
  page,
}) => {
  let calls = 0;
  await page.route('**/api/v1/auth/email/verify', (route) => {
    calls += 1;
    return calls === 1
      ? route.fulfill({ json: { status: 'VERIFIED' } })
      : route.fulfill({
          status: 400,
          json: {
            code: 'TOKEN_INVALID',
            message: '링크가 만료되었거나 이미 사용되었습니다.',
            requestId: '',
          },
        });
  });
  await page.goto('/verify-email?token=abc');
  await page.waitForTimeout(300);
  expect(calls).toBe(0);
  await page.getByRole('button', { name: '이메일 확인하기' }).click();
  await expect(page).toHaveURL(/\/login\?notice=verified$/);
  await expect(page.getByText('이메일 확인을 마쳤어요.')).toBeVisible();
  await page.goto('/verify-email?token=abc');
  await page.getByRole('button', { name: '이메일 확인하기' }).click();
  await expect(page.getByRole('heading', { name: '링크를 쓸 수 없어요' })).toBeVisible();
});
