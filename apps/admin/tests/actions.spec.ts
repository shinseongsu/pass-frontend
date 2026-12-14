import { test, expect } from '@playwright/test';
import { done, signIn } from './operator';

test('the kill switch turns off only with the OTP and the version that was shown', async ({ page }) => {
  await signIn(page);
  let on = true;
  await page.route('**/admin/v1/kill-switch', (route) =>
    route.fulfill({
      json: {
        switches: [{ scope: 'GLOBAL', on, triggerKind: 'MANUAL', version: on ? 7 : 8, changedAt: '2026-12-13T05:00:00Z' }],
        unknownOrders: 2,
      },
    }),
  );
  const bodies: Record<string, unknown>[] = [];
  await page.route('**/admin/v1/kill-switch/off', (route) => {
    bodies.push(route.request().postDataJSON());
    on = false;
    return route.fulfill(done({ on: false, version: 8 }));
  });
  await page.goto('/emergency');
  await expect(page.getByText('멈춤')).toBeVisible();
  await expect(page.getByText('결과를 아직 모르는 주문이 2건 있어요', { exact: false })).toBeVisible();
  const off = page.getByRole('button', { name: '긴급 정지 끄기' });
  await page.getByLabel('사유').fill('점검 끝');
  await expect(off).toBeDisabled();
  await page.getByLabel('OTP 6자리').fill('12a3456');
  await off.click();
  await expect(page.getByText('처리했어요 · 기록 abcdef12')).toBeVisible();
  expect(bodies).toEqual([{ scope: 'GLOBAL', reason: '점검 끝', otp: '123456', expectedVersion: 7 }]);
  await expect(page.getByText('주문 받는 중')).toBeVisible();
  await expect(page.getByRole('button', { name: '긴급 정지 켜기' })).toBeVisible();
});

test('a limit change sends the value and OTP; an empty value turns the override off', async ({ page }) => {
  await signIn(page);
  await page.route('**/admin/v1/limits', (route) => {
    if (route.request().method() === 'PUT') return route.fulfill(done({ before: '500000', after: null }));
    return route.fulfill({
      json: {
        provisional: true,
        keys: ['max_order_amount', 'max_daily_order_count'],
        defaults: { DOMESTIC: { maxOrderAmountKrw: '1000000', maxDailyOrderCount: 50, maxDailyBuyAmountKrw: '5000000' } },
        overrides: [{ scope: 'GLOBAL', limitKey: 'max_order_amount', value: '500000', enabled: true, version: 1, updatedAt: '2026-12-13T05:00:00Z' }],
      },
    });
  });
  const puts: unknown[] = [];
  page.on('request', (request) => {
    if (request.method() === 'PUT') puts.push(request.postDataJSON());
  });
  await page.goto('/limits');
  await expect(page.getByRole('cell', { name: '1회 주문 금액(원)' })).toBeVisible();
  await page.getByLabel('사유').fill('원래대로');
  await page.getByLabel('OTP 6자리').fill('654321');
  await page.getByRole('button', { name: '바꾸기' }).click();
  await expect(page.getByText('처리했어요', { exact: false })).toBeVisible();
  expect(puts).toEqual([{ scope: 'GLOBAL', limitKey: 'max_order_amount', value: null, reason: '원래대로', otp: '654321' }]);
});

test('a hold that still differs stays, and the server says why', async ({ page }) => {
  await signIn(page);
  await page.route('**/admin/v1/orders/unknown', (route) => route.fulfill({ json: { orders: [], count: 0 } }));
  await page.route('**/admin/v1/ledger/holds', (route) =>
    route.fulfill({
      json: {
        holds: [{ accountId: '01a2b0e0-0000-7000-8000-00000000a001', userId: '01a2b0e0-0000-7000-8000-0000000000b1',
          market: 'DOMESTIC', hold: 'LEDGER_MISMATCH', differences: ['cash'], checkedAt: '2026-12-13T07:00:00Z' }],
      },
    }),
  );
  await page.route('**/admin/v1/ledger/holds/*/release', (route) =>
    route.fulfill({
      status: 409,
      json: { code: 'LEDGER_STILL_MISMATCHED', message: '원장이 아직 맞지 않아 보류를 풀지 않았어요.', requestId: 't' },
    }),
  );
  await page.goto('/orders');
  await expect(page.getByText('결과를 모르는 주문이 없어요')).toBeVisible();
  await expect(page.getByText('cash')).toBeVisible();
  const hold = page.getByRole('region', { name: '원장 대사' });
  await hold.getByLabel('사유').first().fill('확인함');
  await hold.getByLabel('OTP 6자리').fill('111111');
  await hold.getByRole('button', { name: '보류 풀기' }).click();
  await expect(hold.getByRole('alert')).toHaveText('원장이 아직 맞지 않아 보류를 풀지 않았어요.');
});

test('the KIS paper balance switches between domestic and US', async ({ page }) => {
  await signIn(page);
  await page.route('**/admin/v1/brokers', (route) =>
    route.fulfill({ json: { brokers: [{ server: 'broker-kis-server', status: 'UP' }, { server: 'broker-toss-server', status: 'UNREACHABLE' }] } }),
  );
  await page.route('**/admin/v1/brokers/kis/balance?**', (route) => {
    const env = new URL(route.request().url()).searchParams.get('environment');
    const krw = env === 'kr-demo';
    return route.fulfill({
      json: {
        environment: env, asOf: '2026-12-13T05:00:00Z', currency: krw ? 'KRW' : 'USD',
        summary: { valuation: '0', purchaseAmount: '0', profit: '0', cash: krw ? '10000000' : '1000', totalAssets: krw ? '10000000' : '1000' },
        holdings: [],
      },
    });
  });
  await page.goto('/brokers');
  await expect(page.getByText('응답 없음')).toBeVisible();
  await expect(page.getByText('10,000,000원').first()).toBeVisible();
  await page.getByRole('tab', { name: '미국 모의' }).click();
  await expect(page.getByText('US$1,000.00').first()).toBeVisible();
});

test('a stale version is refused and the card reads the switch again, so the next try uses the new version', async ({ page }) => {
  await signIn(page);
  let version = 7;
  await page.route('**/admin/v1/kill-switch', (route) =>
    route.fulfill({
      json: { switches: [{ scope: 'GLOBAL', on: true, triggerKind: 'MANUAL', version, changedAt: '2026-12-13T05:00:00Z' }], unknownOrders: 0 },
    }),
  );
  await page.route('**/admin/v1/kill-switch/off', (route) => {
    version = 9;
    return route.fulfill({ status: 409, json: { code: 'VERSION_CHANGED', message: '그사이 상태가 바뀌었어요. 다시 확인해 주세요.', requestId: 't' } });
  });
  await page.goto('/emergency');
  await expect(page.getByText('버전 7')).toBeVisible();
  await page.getByLabel('사유').fill('점검 끝');
  await page.getByLabel('OTP 6자리').fill('123456');
  await page.getByRole('button', { name: '긴급 정지 끄기' }).click();
  await expect(page.getByText('그사이 상태가 바뀌었어요', { exact: false })).toBeVisible();
  await expect(page.getByText('버전 9')).toBeVisible();
});
