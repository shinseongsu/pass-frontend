import { test, expect } from '@playwright/test';
import { signIn } from './operator';

test('the stats area lists the tool links with Korean names, Trino included (13단계)', async ({ page }) => {
  await signIn(page);
  await page.route('**/admin/v1/links', (route) =>
    route.fulfill({
      json: { links: { grafana: 'http://127.0.0.1:3001', jaeger: 'http://127.0.0.1:16686', trino: 'http://127.0.0.1:18080' } },
    }),
  );
  await page.goto('/stats');
  const tools = page.getByRole('region', { name: '운영 도구' });
  await expect(tools.getByText('Trino 분석 조회')).toBeVisible();
  await expect(tools.getByRole('link', { name: /127\.0\.0\.1:18080/ })).toHaveAttribute('href', 'http://127.0.0.1:18080');
  await expect(tools.getByText('Grafana 대시보드')).toBeVisible();
});

test('the stats area names the data jobs and the gold dashboard (14단계)', async ({ page }) => {
  await signIn(page);
  await page.route('**/admin/v1/links', (route) =>
    route.fulfill({
      json: { links: { airflow: 'http://127.0.0.1:18083', superset: 'http://127.0.0.1:18088' } },
    }),
  );
  await page.goto('/stats');
  const tools = page.getByRole('region', { name: '운영 도구' });
  await expect(tools.getByText('Airflow 작업 일정')).toBeVisible();
  await expect(tools.getByText('Superset 통계 화면')).toBeVisible();
  await expect(tools.getByRole('link', { name: /127\.0\.0\.1:18088/ })).toHaveAttribute('href', 'http://127.0.0.1:18088');
});
