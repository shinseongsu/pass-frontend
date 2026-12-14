import { test, expect } from './fixtures';
import { mockAccounts } from './mock-accounts';
test('desktop and mobile stay within viewport and keep the menu in reach', async ({ page }) => {
  await mockAccounts(page);
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.goto('/broker');
  await expect(page.getByRole('table')).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  expect(
    await page.evaluate(() =>
      [...document.fonts].some(
        (font) => font.family.includes('Noto Sans KR Variable') && font.status === 'loaded',
      ),
    ),
  ).toBe(true);
  await page.screenshot({
    path: 'test-results/desktop.png',
    fullPage: true,
    animations: 'disabled',
  });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('.mobile-stock').first()).toBeVisible();
  await expect(page.getByRole('table')).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({
    path: 'test-results/mobile.png',
    fullPage: true,
    animations: 'disabled',
  });
  // One menu on every width: the top bar keeps all three places in reach on a phone. C1: the securities-company
  // balance is not in it; `/broker` still opens for the key owner who types it.
  const nav = page.getByRole('navigation', { name: '주요 기능' });
  // 2026-12-13 점검: "자동 주문" was visible to the test but cut off past the right edge on a phone. Every tab must sit
  // wholly inside the screen.
  for (const label of ['홈', '종목 찾기', '코인', '주문 내역', '자동 주문']) {
    const link = nav.getByRole('link', { name: label, exact: true });
    await expect(link).toBeVisible();
    const box = await link.boundingBox();
    expect(box && box.x >= 0 && box.x + box.width <= 390).toBe(true);
  }
  await expect(nav.getByRole('link', { name: '증권사 계좌' })).toHaveCount(0);
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    for (const amount of await page.locator('.summary-hero').all()) {
      expect(await amount.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    }
  }
});
