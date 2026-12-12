import { test, expect } from './fixtures';
import { accounts } from './stock-fixture';

const methods = { email: 'investor@example.com', hasPassword: true, identities: [], available: [] };
const stock = { commissionRate: '0.000140527', sellTaxRate: '0.002' };
const fund = { commissionRate: '0.000140527', sellTaxRate: '0' };

test('the domestic rules show that ETF·ETN sales pay no sell tax (B5)', async ({ page }) => {
  const terms = {
    ...accounts.terms,
    feesByType: { DOMESTIC: { STOCK: stock, ETF: fund, ETN: fund } },
  };
  await page.route('**/api/v1/accounts', (route) =>
    route.fulfill({ json: { ...accounts, terms } }),
  );
  await page.route('**/api/v1/me/login-methods', (route) => route.fulfill({ json: methods }));
  await page.goto('/settings');
  const rules = page.getByRole('region', { name: '계좌 규칙' });
  await expect(rules.getByText('0.2%')).toBeVisible();
  await expect(rules.getByText('ETF·ETN 매도 세금')).toBeVisible();
  await expect(rules.getByText('0%', { exact: true })).toBeVisible();
  await expect(rules.getByText(/ETF도 매도 세금/)).toHaveCount(0);
});

const ids = {
  DOMESTIC: '0193a1b2-7c00-7abc-8def-00000000a001',
  OVERSEAS: '0193a1b2-7c00-7abc-8def-00000000a002',
};
const overview = (round: number, openedAt: string) => ({
  ...accounts,
  accounts: [
    { ...accounts.accounts[0], accountId: ids.DOMESTIC, generation: round, openedAt },
    {
      ...accounts.accounts[0],
      accountId: ids.OVERSEAS,
      environment: 'us-virtual',
      market: 'OVERSEAS',
      currency: 'USD',
      generation: 1,
    },
  ],
});
const now = (session: string | null, closesAt: string | null) => ({
  market: 'DOMESTIC',
  tradeDate: '',
  tradingDay: true,
  session,
  at: new Date().toISOString(),
  closesAt,
  nextOpenAt: null,
  closingAuctionStartsAt: null,
});

test('reset asks once more, then starts the next round; the same day it is not offered again (B4)', async ({
  page,
}) => {
  let round = 1;
  const sent: string[] = [];
  await page.route('**/api/v1/accounts', (route) =>
    route.fulfill({
      json: overview(round, round > 1 ? new Date().toISOString() : '2026-12-01T00:00:00Z'),
    }),
  );
  await page.route('**/api/v1/me/login-methods', (route) => route.fulfill({ json: methods }));
  await page.route('**/api/v1/calendar/now?*', (route) => route.fulfill({ json: now(null, null) }));
  await page.route('**/api/v1/accounts/*/reset', (route) => {
    sent.push(route.request().url());
    round = 2;
    return route.fulfill({
      json: {
        accountId: 'n',
        previousAccountId: ids.DOMESTIC,
        market: 'DOMESTIC',
        generation: 2,
        openedAt: new Date().toISOString(),
        canceledOrders: 1,
      },
    });
  });
  await page.goto('/settings');
  const section = page.getByRole('region', { name: '계좌 초기화' });
  await expect(section.getByText('국내 주식 · 1회차')).toBeVisible();
  await section.getByRole('button', { name: '초기화' }).first().click();
  const confirm = section.getByRole('group', { name: '국내 주식 초기화 확인' });
  await expect(
    confirm.getByText('국내 주식 계좌를 10,000,000원으로 다시 시작할까요?'),
  ).toBeVisible();
  expect(sent).toHaveLength(0);
  await confirm.getByRole('button', { name: '초기화하기' }).click();
  await expect(page.getByText('국내 주식 계좌를 2회차로 새로 시작했어요')).toBeVisible();
  await expect(section.getByText('국내 주식 · 2회차')).toBeVisible();
  await expect(section.getByText('오늘 초기화했어요 · 내일 다시 할 수 있어요')).toBeVisible();
  expect(sent).toEqual([expect.stringContaining(`/api/v1/accounts/${ids.DOMESTIC}/reset`)]);
});

test('while the market is open the stock reset waits for the close, and a refusal is shown as it is (B4)', async ({
  page,
}) => {
  await page.route('**/api/v1/accounts', (route) =>
    route.fulfill({ json: overview(1, '2026-12-01T00:00:00Z') }),
  );
  await page.route('**/api/v1/me/login-methods', (route) => route.fulfill({ json: methods }));
  await page.route('**/api/v1/calendar/now?market=DOMESTIC', (route) =>
    route.fulfill({ json: now('REGULAR', '2099-01-01T06:30:00Z') }),
  );
  await page.route('**/api/v1/calendar/now?market=US', (route) =>
    route.fulfill({ json: now(null, null) }),
  );
  await page.route('**/api/v1/accounts/*/reset', (route) =>
    route.fulfill({
      status: 409,
      json: {
        code: 'RESET_ALREADY_TODAY',
        message: '이 계좌는 오늘 이미 초기화했어요. 내일 다시 할 수 있어요.',
        requestId: 'r1',
      },
    }),
  );
  await page.goto('/settings');
  const section = page.getByRole('region', { name: '계좌 초기화' });
  await expect(section.getByText('장이 끝난 뒤 초기화할 수 있어요 · 15:30')).toBeVisible();
  const buttons = section.getByRole('button', { name: '초기화', exact: true });
  await expect(buttons.first()).toBeDisabled();
  await buttons.last().click();
  await section.getByRole('button', { name: '초기화하기' }).click();
  await expect(
    section.getByText('이 계좌는 오늘 이미 초기화했어요. 내일 다시 할 수 있어요.'),
  ).toBeVisible();
  await expect(section.getByText('오류 확인 번호')).toHaveCount(0);
});
