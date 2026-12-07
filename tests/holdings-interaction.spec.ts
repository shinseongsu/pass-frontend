import { test, expect } from '@playwright/test';
import { mockAccounts } from './mock-accounts';

test('stock selection, sort and portfolio filters use loaded holdings', async ({ page }) => {
  const requests = await mockAccounts(page);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  const table = page.getByRole('table');
  await table.getByRole('button', { name: 'SK하이닉스 상세보기', exact: true }).click();
  const detail = page.getByRole('region', { name: '선택 종목 상세' });
  await expect(detail.getByRole('heading', { name: 'SK하이닉스' })).toBeVisible();
  await expect(detail).toContainText('18주');
  await page.getByRole('combobox', { name: '종목 정렬' }).selectOption('profitRate');
  await expect(table.locator('tbody tr').first()).toContainText('NAVER');
  await page.getByRole('button', { name: '수익 중 2', exact: true }).click();
  await expect(table.locator('tbody tr')).toHaveCount(2);
  await expect(table.getByText('SK하이닉스', { exact: true })).toHaveCount(0);
  expect(requests).toEqual(['kr-demo']);
});

test('Toss quick search supports Hangul initials and keyboard selection', async ({ page }) => {
  const requests = await mockAccounts(page);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await expect(page.getByRole('table')).toBeVisible();
  await page.keyboard.press('/');
  const dialog = page.getByRole('dialog', { name: '보유 종목 빠른 검색' });
  const search = dialog.getByRole('combobox');
  await expect(search).toBeFocused();
  await search.fill('ㅅㅅ');
  await expect(dialog.getByRole('option')).toHaveCount(1);
  await expect(dialog.getByRole('option')).toContainText('삼성전자');
  await search.press('Enter');
  await expect(dialog).toHaveCount(0);
  await expect(
    page.getByRole('table').getByRole('button', { name: '삼성전자 상세보기' }),
  ).toHaveAttribute('aria-pressed', 'true');
  const trigger = page.getByRole('button', { name: '보유 종목 빠른 검색 열기' });
  await trigger.click();
  await dialog.getByRole('combobox').press('ArrowDown');
  await expect(dialog.getByRole('option').nth(1)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await page.getByRole('textbox', { name: '종목 검색' }).fill('ㅎㅇㄴㅅ');
  await expect(page.getByRole('table').locator('tbody tr')).toHaveCount(1);
  await expect(page.getByRole('table')).toContainText('SK하이닉스');
  expect(requests).toEqual(['kr-demo']);
});

test('mobile details close safely and environment changes clear selected stock', async ({
  page,
}) => {
  await mockAccounts(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const stock = page.getByRole('button', { name: 'SK하이닉스 상세보기', exact: true });
  await stock.click();
  const detail = page.getByRole('dialog', { name: '종목 상세', exact: true });
  await expect(detail.getByRole('heading', { name: 'SK하이닉스' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(detail).toBeHidden();
  await expect(stock).toBeFocused();
  await page.getByRole('button', { name: '보유 종목 빠른 검색 열기' }).click();
  const search = page.getByRole('dialog', { name: '보유 종목 빠른 검색' });
  await search.getByRole('combobox').fill('ㅅㅅ');
  await search.getByRole('combobox').press('Enter');
  await expect(detail.getByRole('heading', { name: '삼성전자' })).toBeVisible();
  await expect(search).toHaveCount(0);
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
