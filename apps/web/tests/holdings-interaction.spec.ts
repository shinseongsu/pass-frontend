import { test, expect } from './fixtures';
import { mockAccounts } from './mock-accounts';

test('stock selection, sort and portfolio filters use loaded holdings', async ({ page }) => {
  const requests = await mockAccounts(page);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/broker');
  const table = page.getByRole('table');
  await table.getByRole('button', { name: 'SK하이닉스 상세보기', exact: true }).click();
  const detail = page.getByRole('region', { name: '선택 종목 상세' });
  await expect(detail.getByRole('heading', { name: 'SK하이닉스' })).toBeVisible();
  await expect(detail).toContainText('18주');
  await page.getByRole('combobox', { name: '종목 정렬' }).selectOption('profitRate');
  await expect(table.locator('tbody tr').first()).toContainText('NAVER');
  await page.getByRole('button', { name: '수익 2', exact: true }).click();
  await expect(table.locator('tbody tr')).toHaveCount(2);
  await expect(table.getByText('SK하이닉스', { exact: true })).toHaveCount(0);
  expect(requests).toEqual(['kr-demo']);
});

test('one holdings search: `/` jumps to it and Hangul initials match', async ({ page }) => {
  const requests = await mockAccounts(page);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/broker');
  await expect(page.getByRole('table')).toBeVisible();
  // The old header quick search was a second search over the same list; only the list's own search remains.
  await expect(page.getByRole('textbox', { name: /검색/ })).toHaveCount(1);
  await page.keyboard.press('/');
  const search = page.getByRole('textbox', { name: '종목 검색' });
  await expect(search).toBeFocused();
  await search.fill('ㅅㅅ');
  await expect(page.getByRole('table').locator('tbody tr')).toHaveCount(1);
  await expect(page.getByRole('table')).toContainText('삼성전자');
  await search.fill('ㅎㅇㄴㅅ');
  await expect(page.getByRole('table').locator('tbody tr')).toHaveCount(1);
  await expect(page.getByRole('table')).toContainText('SK하이닉스');
  expect(requests).toEqual(['kr-demo']);
});

test('mobile details close safely and environment changes clear selected stock', async ({
  page,
}) => {
  await mockAccounts(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/broker');
  const stock = page.getByRole('button', { name: 'SK하이닉스 상세보기', exact: true });
  await stock.click();
  const detail = page.getByRole('dialog', { name: '종목 상세', exact: true });
  await expect(detail.getByRole('heading', { name: 'SK하이닉스' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(detail).toBeHidden();
  await expect(stock).toBeFocused();
  await page.getByRole('button', { name: '삼성전자 상세보기', exact: true }).click();
  await expect(detail.getByRole('heading', { name: '삼성전자' })).toBeVisible();
  await page.getByRole('button', { name: '종목 상세 닫기' }).click();
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
  await page.getByRole('button', { name: '미국 모의투자', exact: true }).click();
  await page.getByRole('button', { name: '애플 상세보기', exact: true }).click();
  await expect(detail.getByRole('heading', { name: '애플' })).toBeVisible();
  await expect(detail).not.toContainText('삼성전자');
  await page.screenshot({
    path: 'test-results/holding-mobile.png',
    fullPage: false,
    animations: 'disabled',
  });
});
