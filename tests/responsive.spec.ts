import { test, expect } from '@playwright/test';
import { mockAccounts } from './mock-accounts';
test('desktop and mobile stay within viewport and provide usable menus', async ({ page }) => {
  await mockAccounts(page);
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.goto('/');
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
  await page.getByRole('button', { name: '메뉴 열기', exact: true }).click();
  await expect(page.getByRole('button', { name: '계좌 확인', exact: true })).toBeVisible();
  await page.getByRole('button', { name: '이용 안내', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: '확인했어요', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    for (const amount of await page.locator('.card-value,.hero-value').all()) {
      expect(await amount.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    }
  }
});
