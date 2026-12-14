import { test, expect } from '@playwright/test';
import { done, signIn } from './operator';

const sources = [
  { code: 'DART', configured: true, enabled: true, pollIntervalSec: 600, cursor: '20261214000004', pausedUntil: '2026-12-15',
    lastRunAt: '2026-12-14T09:30:00Z', lastResult: 'FAILED', lastError: 'DART_020',
    lastRun: { startedAt: '2026-12-14T09:30:00Z', finishedAt: '2026-12-14T09:30:01Z', result: 'FAILED', fetched: 0, inserted: 0, errorCode: 'DART_020' } },
  { code: 'EDGAR', configured: false, enabled: true, pollIntervalSec: 1800, cursor: null, pausedUntil: null, lastRunAt: null,
    lastResult: 'SKIPPED', lastError: null, lastRun: null },
];

test('the filing sources say why they rest, and collecting now and reindexing need a reason (17단계)', async ({ page }) => {
  await signIn(page);
  await page.route('**/admin/v1/insight/sources', (route) => route.fulfill({ json: { sources } }));
  const bodies: unknown[] = [];
  await page.route('**/admin/v1/insight/sources/EDGAR/run', (route) => {
    bodies.push(route.request().postDataJSON());
    return route.fulfill(done({ source: 'EDGAR', result: 'SKIPPED', fetched: 0, inserted: 0, errorCode: null }));
  });
  await page.route('**/admin/v1/insight/reindex', (route) => route.fulfill(done({ documents: 5 })));
  await page.goto('/insight');
  const panel = page.getByRole('region', { name: '공시 수집' });
  await expect(panel.getByText('2026-12-15까지 쉼 · DART_020', { exact: false })).toBeVisible();
  await expect(panel.getByText('꺼짐 · User-Agent 없음')).toBeVisible();
  const edgar = page.getByRole('button', { name: 'EDGAR 지금 수집' }).locator('xpath=..');
  await edgar.getByLabel('사유').fill('새 공시 확인');
  await page.getByRole('button', { name: 'EDGAR 지금 수집' }).click();
  expect(bodies).toEqual([{ reason: '새 공시 확인' }]);
  await expect(panel.getByText('처리했어요 · 꺼짐 · 읽음 0건 · 새 공시 0건', { exact: false })).toBeVisible();
  const reindex = page.getByRole('button', { name: '다시 색인' }).locator('xpath=..');
  await reindex.getByLabel('사유').fill('색인 다시');
  await page.getByRole('button', { name: '다시 색인' }).click();
  await expect(panel.getByText('공시 5건을 검색과 관계에 다시 넣었어요', { exact: false })).toBeVisible();
});
