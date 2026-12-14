import type { Page } from '@playwright/test';

/** A logged-in operator for console pages (the real check is the gateway's; here only the screen is tested). */
export const operator = {
  operator: { id: 'op-1', loginId: 'ops', displayName: '운영자', roles: ['ADMIN'] },
  sessionExpiresAt: '2026-12-08T08:00:00Z',
  idleExpiresAt: '2026-12-08T00:30:00Z',
};

export const signIn = (page: Page) =>
  page.route('**/admin/v1/auth/me', (route) => route.fulfill({ json: operator }));

export const done = (answer: Record<string, unknown> = {}) => ({
  json: { operationId: '01a2b0e0-0000-7000-8000-0000abcdef12', result: 'SUCCEEDED', answer },
});
