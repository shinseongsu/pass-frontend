import { test, expect } from '@playwright/test';
import { done, signIn } from './operator';

const dividend = {
  id: '01a2b0e0-0000-7000-8000-0000000ca001', market: 'DOMESTIC', symbol: '005930', actionType: 'CASH_DIVIDEND', status: 'SCHEDULED',
  confirmed: false, held: false, holdReason: null, source: 'DART', sourceDocKey: '20261214000001', title: '현금ㆍ현물배당결정',
  recordDate: '2026-12-31', exDate: '2026-12-30', exDateSource: 'CALCULATED', effectiveDate: null, payDate: null, ratioFrom: null,
  ratioTo: null, cashPerShare: '361', currency: 'KRW', accounts: 0, lastError: null, missing: [], updatedAt: '2026-12-14T09:00:00Z',
};

test('a collected dividend is confirmed with the OTP and a pay date, then shows its accounts', async ({ page }) => {
  await signIn(page);
  let confirmed = false;
  await page.route('**/admin/v1/corporate-actions', (route) =>
    route.fulfill({
      json: {
        actions: [confirmed ? { ...dividend, confirmed: true, status: 'ENTITLED', accounts: 2, payDate: '2027-04-20' } : dividend],
        sources: { DART: true, EDGAR: false },
        runs: [{ source: 'DART', startedAt: '2026-12-14T09:30:00Z', finishedAt: '2026-12-14T09:30:02Z', result: 'OK', fetched: 1, upserted: 1, errorCode: null }],
      },
    }),
  );
  const bodies: unknown[] = [];
  await page.route(`**/admin/v1/corporate-actions/${dividend.id}/confirm`, (route) => {
    bodies.push(route.request().postDataJSON());
    confirmed = true;
    return route.fulfill(done({}));
  });
  await page.goto('/rights');
  await expect(page.getByText('확인 기다림')).toBeVisible();
  await expect(page.getByText('꺼짐 · 키 없음')).toBeVisible();
  await expect(page.getByText('지급 미정', { exact: false })).toBeVisible();
  await page.getByLabel('지급일 (공시에 없을 때)').fill('2027-04-20');
  const form = page.getByRole('button', { name: '확인하고 반영' }).locator('xpath=..');
  await form.getByLabel('사유').fill('공시 원문 확인');
  await form.getByLabel('OTP 6자리').fill('123456');
  await page.getByRole('button', { name: '확인하고 반영' }).click();
  expect(bodies).toEqual([{ reason: '공시 원문 확인', otp: '123456', payDate: '2027-04-20' }]);
  await expect(page.getByText('권리 확정 · 계좌 2개')).toBeVisible();
  await expect(page.getByRole('button', { name: '확인하고 반영' })).toHaveCount(0);
});

test('a ledger check says how many accounts it checked and how many differed', async ({ page }) => {
  await signIn(page);
  await page.route('**/admin/v1/ledger/holds', (route) => route.fulfill({ json: { holds: [] } }));
  await page.route('**/admin/v1/orders/unknown', (route) => route.fulfill({ json: { orders: [], count: 0 } }));
  await page.route('**/admin/v1/ledger/checks', (route) => route.fulfill(done({ market: 'DOMESTIC', checked: 21, mismatched: 0 })));
  await page.goto('/orders');
  const ledger = page.getByRole('region', { name: '원장 대사' });
  await ledger.getByLabel('사유').fill('점검');
  await ledger.getByRole('button', { name: '대사 실행' }).click();
  await expect(ledger.getByText('처리했어요 · 국내 21계좌 확인 · 차이 0개 · 기록 abcdef12')).toBeVisible();
});
