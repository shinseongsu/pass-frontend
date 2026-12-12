import { test, expect } from './fixtures';
import { mockAccounts } from './mock-accounts';
test('safe default, search, profit filters, refresh and persisted environment', async ({
  page,
}) => {
  const requests = await mockAccounts(page, 300);
  await page.goto('/broker');
  await expect(page.getByRole('button', { name: '국내 모의투자', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(page.getByText('8,638,000원', { exact: true })).toBeVisible();
  expect(requests[0]).toBe('kr-demo');
  await page.getByRole('textbox', { name: '종목 검색' }).fill('삼성');
  await expect(page.getByRole('table').getByText('삼성전자', { exact: true })).toBeVisible();
  await expect(page.getByRole('table').getByText('SK하이닉스', { exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: '검색어 지우기' }).click();
  await page.getByRole('button', { name: '손실 1', exact: true }).click();
  await expect(page.getByRole('table').getByText('SK하이닉스', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: '새로고침', exact: true }).click();
  await expect(page.getByRole('button', { name: '새로고침 중', exact: true })).toBeDisabled();
  await expect(page.getByRole('button', { name: '새로고침', exact: true })).toBeEnabled();
  await page.getByRole('button', { name: '미국 모의투자', exact: true }).click();
  await expect(page.getByText('US$18,247.48', { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: '미국 모의투자', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(page.getByText('US$18,247.48', { exact: true })).toBeVisible();
  expect(requests.at(-1)).toBe('us-demo');
});
test('invalid saved environment resets to paper and live views only request account reads', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('kis.investment-environment', 'not-valid'));
  const requests = await mockAccounts(page);
  await page.goto('/broker');
  await expect(page.getByText('8,638,000원', { exact: true })).toBeVisible();
  expect(requests[0]).toBe('kr-demo');
  await page.getByRole('button', { name: '국내 실투자', exact: true }).click();
  await expect(page.getByRole('button', { name: '국내 실투자', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect.poll(() => requests.at(-1)).toBe('kr-live');
  await page.getByRole('button', { name: '미국 실투자', exact: true }).click();
  await expect(page.getByText('US$18,247.48', { exact: true })).toBeVisible();
  expect(requests.at(-1)).toBe('us-live');
});
