import { test, expect, type Page } from '@playwright/test';
import { signIn } from './operator';

const id = '01a2b0e0-1111-7000-8000-00000000a002';
const account = '01a2b0e0-2222-7000-8000-00000000b001';
const old = '01a2b0e0-2222-7000-8000-00000000b000';
const member = {
  userId: id, emailMasked: 'bo***@example.com', displayName: '보라', status: 'ACTIVE', locked: false,
  joinedAt: '2026-12-05T01:00:00Z', loginMethods: ['PASSWORD', 'KAKAO'],
};
const at = (path: string) => (url: URL) => url.pathname === path;

async function routes(page: Page, searches: unknown[], reveals: unknown[]) {
  await signIn(page);
  await page.route(at('/admin/v1/members/search'), (route) => {
    const body = route.request().postDataJSON();
    searches.push(body);
    const members = body.email === 'nobody' ? [] : [member];
    return route.fulfill({ json: { readId: 'r1', members, nextCursor: null } });
  });
  await page.route(at(`/admin/v1/members/${id}`), (route) =>
    route.fulfill({
      json: {
        readId: 'r2', ...member, emailVerified: true, lockedUntil: null, lockLevel: 0, withdrawnAt: null,
        social: [{ provider: 'KAKAO', linkedAt: '2026-12-05T01:00:00Z', lastLoginAt: null }],
        recentLogins: [{ type: 'LOGIN_SUCCEEDED', occurredAt: '2026-12-11T01:00:00Z', ipMasked: '203.0.113.x', device: 'Chrome / macOS' }],
      },
    }),
  );
  await page.route(at(`/admin/v1/members/${id}/email`), (route) => {
    const body = route.request().postDataJSON();
    reveals.push(body);
    if (body.otp !== '123456') return route.fulfill({ status: 403, json: { code: 'STEP_UP_INVALID', message: 'OTP 번호가 맞지 않아요.' } });
    return route.fulfill({ json: { readId: 'r3', userId: id, email: 'bora@example.com' } });
  });
  await page.route(at(`/admin/v1/members/${id}/accounts`), (route) =>
    route.fulfill({
      json: {
        readId: 'r4', userId: id,
        accounts: [
          { accountId: account, market: 'DOMESTIC', environment: 'kr-virtual', currency: 'KRW', generation: 2, openedAt: '2026-12-10T00:00:00Z',
            closeReason: null, status: 'ACTIVE', snapshotAt: '2026-12-14T00:00:00Z',
            balance: { asOf: '2026-12-14T00:00:00Z', cash: '9300000', valuation: '710000', purchaseAmount: '700000', profit: '10000', totalAssets: '10010000' },
            holdings: [{ symbol: '005930', name: '삼성전자', exchange: 'KRX', quantity: '10', available: '10', averagePrice: '70000',
              currentPrice: '71000', valuation: '710000', profit: '10000', profitRate: '1.43' }] },
          { accountId: old, market: 'DOMESTIC', environment: 'kr-virtual', currency: 'KRW', generation: 1, openedAt: '2026-12-01T00:00:00Z',
            closeReason: 'RESET', status: 'ACTIVE', snapshotAt: null, balance: null, holdings: [] },
        ],
      },
    }),
  );
  await page.route(at(`/admin/v1/members/${id}/accounts/${account}/ledger`), (route) =>
    route.fulfill({
      json: {
        readId: 'r5', accountId: account, market: 'DOMESTIC', currency: 'KRW', nextCursor: null,
        lines: [{ entryId: 'e1', entryType: 'OPENING_DEPOSIT', cashDelta: '10000000', reservedDelta: '0', symbol: null, quantityDelta: null,
          price: null, orderId: null, actionId: null, cashAfter: '10000000', occurredAt: '2026-12-10T00:00:00Z' }],
      },
    }),
  );
}

test('a reason comes first, then members are found with masked emails, and the full email needs the OTP', async ({ page }) => {
  const searches: unknown[] = [];
  const reveals: unknown[] = [];
  await routes(page, searches, reveals);
  await page.goto('/members');
  await expect(page.getByText('조회 사유를 먼저 정해 주세요')).toBeVisible();
  await expect(page.getByRole('button', { name: '찾기' })).toBeDisabled();
  await page.getByLabel('조회 사유').fill('고객 문의 1214-03');
  await page.getByRole('button', { name: '정하기' }).click();
  await page.getByLabel('이메일 일부').fill('bora');
  await page.getByRole('button', { name: '찾기' }).click();
  const row = page.getByRole('row', { name: /보라/ });
  await expect(row).toContainText('bo***@example.com');
  await expect(row).toContainText('이메일, 카카오');
  expect(searches).toEqual([{ email: 'bora', reason: '고객 문의 1214-03', cursor: null }]);

  await row.getByRole('link', { name: '보라' }).click();
  await expect(page).toHaveURL(new RegExp(`/members\\?id=${id}`));
  await expect(page.getByText('203.0.113.x')).toBeVisible();
  await expect(page.getByRole('link', { name: '이 회원의 전략' })).toHaveAttribute('href', `/strategies?user=${id}`);
  await expect(page.getByRole('link', { name: '이 회원의 한도' })).toHaveAttribute('href', `/limits?scope=USER%3A${id}`);
  await expect(page.getByText('bora@example.com')).toHaveCount(0);
  await page.getByRole('button', { name: '전체 보기' }).click();
  await page.getByLabel('OTP 6자리').fill('000000');
  await page.getByRole('button', { name: '확인' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'OTP' })).toHaveText('OTP 번호가 맞지 않아요.');
  await page.getByLabel('OTP 6자리').fill('123456');
  await page.getByRole('button', { name: '확인' }).click();
  await expect(page.getByText('bora@example.com')).toBeVisible();
  expect(reveals).toEqual([
    { reason: '고객 문의 1214-03', otp: '000000' },
    { reason: '고객 문의 1214-03', otp: '123456' },
  ]);
});

test('a member page shows accounts with the reset history and the ledger, each read with the reason', async ({ page }) => {
  await routes(page, [], []);
  const reasons: string[] = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.pathname.startsWith('/admin/v1/members/') && request.method() === 'GET') reasons.push(url.searchParams.get('reason') ?? '');
  });
  await page.goto(`/members?id=${id}`);
  await page.getByLabel('조회 사유').fill('배당 문의');
  await page.getByRole('button', { name: '정하기' }).click();
  await expect(page.getByText('삼성전자')).toBeVisible();
  await expect(page.getByText('10,010,000원')).toBeVisible();
  await expect(page.getByText('1회차')).toBeVisible();
  await page.getByRole('tab', { name: '원장' }).click();
  await expect(page.getByRole('row', { name: /처음 입금/ })).toContainText('+10,000,000원');
  expect(reasons.length).toBeGreaterThanOrEqual(3);
  expect(new Set(reasons)).toEqual(new Set(['배당 문의']));
});

test('a search that finds nobody says so', async ({ page }) => {
  await routes(page, [], []);
  await page.goto('/members');
  await page.getByLabel('조회 사유').fill('문의');
  await page.getByRole('button', { name: '정하기' }).click();
  await page.getByLabel('이메일 일부').fill('nobody');
  await page.getByRole('button', { name: '찾기' }).click();
  await expect(page.getByText('찾는 회원이 없어요')).toBeVisible();
});
