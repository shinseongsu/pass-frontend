import { test as base, expect, type Page } from '@playwright/test';

export const signedInUser = {
  id: '0193a1b2-7c00-7abc-8def-000000000001',
  displayName: '김투자',
  email: 'investor@example.com',
  roles: ['USER'],
};

/** A logged-in browser: the session check answers with a user unless a test replaces the route. */
export async function mockSession(page: Page, signedIn = true) {
  await page.route('**/api/v1/auth/session', (route) =>
    signedIn
      ? route.fulfill({
          json: { user: signedInUser, sessionExpiresAt: '2027-01-07T00:00:00Z' },
        })
      : route.fulfill({
          status: 401,
          json: { code: 'UNAUTHENTICATED', message: '로그인이 필요합니다.', requestId: 'r-1' },
        }),
  );
}

/** Every account test starts logged in; auth tests opt out with `test.use({ signedIn: false })`. */
export const test = base.extend<{ signedIn: boolean }>({
  signedIn: [true, { option: true }],
  page: async ({ page, signedIn }, provide) => {
    // No social provider unless a test says so (a later route for the same URL wins).
    await page.route('**/api/v1/auth/oauth/providers', (route) => route.fulfill({ json: [] }));
    // The live quote stream stays quiet unless a test feeds it: an empty stream that asks to wait 10 minutes.
    await page.route('**/api/v1/market/stream', (route) =>
      route.fulfill({ contentType: 'text/event-stream', body: 'retry: 600000\n\n' }),
    );
    // The account stream and the daily closes stay quiet and empty too (9-d, 9-f).
    await page.route('**/api/v1/accounts/stream?*', (route) =>
      route.fulfill({ contentType: 'text/event-stream', body: 'retry: 600000\n\n' }),
    );
    await page.route('**/api/v1/accounts/daily?*', (route) => route.fulfill({ json: { closes: [] } }));
    // 배당·분할 (16단계): none unless a test says so.
    await page.route('**/api/v1/accounts/corporate-actions?*', (route) => route.fulfill({ json: { entries: [] } }));
    // Paths the backend is still adding (A8 MarketNow, B9 health) answer 404 so the screen hides those lines.
    const missing = { code: 'NOT_FOUND', message: '없음', requestId: 't' };
    await page.route('**/api/v1/calendar/now?*', (route) => route.fulfill({ status: 404, json: missing }));
    await page.route('**/api/v1/market/health', (route) => route.fulfill({ status: 404, json: missing }));
    await page.route('**/api/v1/notifications?*', (route) => route.fulfill({ json: { notifications: [] } }));
    // 공시 (17단계): nothing collected unless a test says so.
    const noStock = { code: 'STOCK_NOT_FOUND', message: '없음', requestId: 't' };
    await page.route('**/api/v1/insight/graph/**', (route) => route.fulfill({ status: 404, json: noStock }));
    await page.route('**/api/v1/insight/rankings/**', (route) =>
      route.fulfill({ json: { code: 'DISCLOSURES', market: 'DOMESTIC', windowDays: 7, items: [], asOf: '2026-12-14T00:00:00Z' } }));
    await page.route('**/api/v1/insight/search?*', (route) => route.fulfill({ json: { items: [], degraded: false } }));
    if (signedIn) await mockSession(page);
    await provide(page);
  },
});

export { expect };
