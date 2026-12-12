import { test, expect } from './fixtures';
import { snapshot } from './account-fixture';
import { mockAccounts } from './mock-accounts';
test('loading, failure, retry and empty account are distinct', async ({ page }) => {
  await page.route('**/api/account?*', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    await route.fulfill({
      status: 503,
      json: {
        code: 'CONFIGURATION_REQUIRED',
        message: '서버의 계좌 연결 설정을 확인해 주세요.',
        requestId: 'test-request',
      },
    });
  });
  await page.goto('/broker');
  await expect(page.getByText('계좌 정보를 불러오고 있어요', { exact: true })).toBeVisible();
  await expect(page.locator('.error-banner[role="alert"]')).toContainText('서버의 계좌 연결 설정');
  await expect(page.getByRole('region', { name: '계좌 요약' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: '종목 검색' })).toBeDisabled();
  await expect(page.getByText('test-request', { exact: true })).toBeHidden();
  await page.getByText('오류 확인 번호', { exact: true }).click();
  await expect(page.getByText('test-request', { exact: true })).toBeVisible();
  await page.screenshot({
    path: 'test-results/error-desktop.png',
    fullPage: true,
    animations: 'disabled',
  });
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({
    path: 'test-results/error-mobile.png',
    fullPage: true,
    animations: 'disabled',
  });
  await page.unroute('**/api/account?*');
  await page.route('**/api/account?*', (route) =>
    route.fulfill({ json: snapshot('kr-demo', true) }),
  );
  await page.getByRole('button', { name: '다시 시도', exact: true }).click();
  await expect(page.getByText('아직 보유한 종목이 없어요', { exact: true })).toBeVisible();
});
test('failed refresh keeps the last snapshot and labels it as old data', async ({ page }) => {
  await mockAccounts(page);
  await page.goto('/broker');
  await expect(page.getByText('8,638,000원', { exact: true })).toBeVisible();
  await page.unroute('**/api/account?*');
  await page.route('**/api/account?*', (route) =>
    route.fulfill({
      status: 502,
      json: {
        code: 'UPSTREAM_UNREACHABLE',
        message: '증권사 서버에 연결하지 못했습니다.',
        requestId: 'refresh-request',
      },
    }),
  );
  await page.getByRole('button', { name: '새로고침', exact: true }).click();
  await expect(page.locator('.error-banner')).toContainText('마지막으로 조회한 결과');
  await expect(page.getByText('8,638,000원', { exact: true })).toBeVisible();
});
