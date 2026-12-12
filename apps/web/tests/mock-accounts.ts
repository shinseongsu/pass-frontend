import type { Page } from '@playwright/test';
import { snapshot } from './account-fixture';
export async function mockAccounts(page: Page, delay = 0) {
  const requests: string[] = [];
  await page.route('**/api/account?*', async (route) => {
    const env = new URL(route.request().url()).searchParams.get('environment')!;
    requests.push(env);
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
    await route.fulfill({ json: snapshot(env) });
  });
  return requests;
}
