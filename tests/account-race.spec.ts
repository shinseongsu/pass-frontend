import { test, expect } from '@playwright/test';
import { snapshot } from './account-fixture';
test('late response from the old environment cannot overwrite the new one', async ({ page }) => {
  await page.route('**/api/account?*', async (route) => {
    const env = new URL(route.request().url()).searchParams.get('environment')!;
    await new Promise((resolve) => setTimeout(resolve, env === 'kr-demo' ? 1200 : 100));
    await route.fulfill({ json: snapshot(env) });
  });
  await page.goto('/');
  await page.getByRole('button', { name: '미국 모의투자', exact: true }).click();
  await expect(page.getByText('US$18,247.50', { exact: true })).toBeVisible();
  await page.waitForTimeout(1400);
  await expect(page.getByText('US$18,247.50', { exact: true })).toBeVisible();
  await expect(page.getByText('₩28,475,000', { exact: true })).toHaveCount(0);
});
