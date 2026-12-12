import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { account, stockScreen, tradeOrder } from './stock-fixture';

/** ① price → ② quantity → ③ confirm on the stock screen. */
async function toConfirm(page: Page, quantity: string, price?: string) {
  await page.goto('/instruments/KRX/005930');
  const sheet = page.getByLabel('주문', { exact: true });
  await expect(sheet.getByRole('heading', { name: '얼마에 살까요?' })).toBeVisible();
  const priceBox = sheet.getByLabel('지정가 (원)');
  await expect(priceBox).toHaveValue('71,000');
  if (price) await priceBox.fill(price);
  await sheet.getByRole('button', { name: '다음' }).click();
  await sheet.getByLabel('수량').fill(quantity);
  await sheet.getByRole('button', { name: '다음' }).click();
  return sheet;
}

test('an order goes through three steps with one clientOrderId, and a refusal says why and what next', async ({ page }) => {
  await stockScreen(page, { cash: '9000000' });
  const sent: Record<string, unknown>[] = [];
  await page.route('**/api/v1/orders', (route) => {
    sent.push(route.request().postDataJSON());
    if (sent.length === 1) return route.fulfill({ status: 504, json: { code: 'RESULT_UNKNOWN', message: '결과를 확인하지 못했습니다.', requestId: 't' } });
    return route.fulfill({ status: 201, json: tradeOrder('REJECTED', { rejectKind: 'RISK_REJECTED', rejectCode: 'ORDER_AMOUNT_EXCEEDED' }) });
  });
  const sheet = await toConfirm(page, '3');
  await expect(sheet.getByRole('heading', { name: '삼성전자 3주를 매수할까요?' })).toBeVisible();
  await expect(sheet.getByText('가상 주문이라 실제 증권사로 나가지 않아요')).toBeVisible();
  await expect(sheet.getByText('수수료 (추정)')).toBeVisible();
  await sheet.getByRole('button', { name: '매수하기' }).click();
  await expect(sheet.getByText('결과를 확인하지 못했습니다.')).toBeVisible();
  await sheet.getByRole('button', { name: '같은 주문으로 다시 보내기' }).click();
  await expect(sheet.getByRole('heading', { name: '주문하지 못했어요' })).toBeVisible();
  await expect(sheet.getByText('한 번에 주문할 수 있는 금액을 넘었어요 · 수량을 줄여 주세요')).toBeVisible();
  // A7: the limit is named only now, after the refusal.
  await expect(sheet.getByText(/한 번에 1,000,000원·1000주/)).toBeVisible();
  expect(sent).toHaveLength(2);
  expect(sent[0].clientOrderId).toBe(sent[1].clientOrderId);
  expect(sent[0]).toMatchObject({ environment: 'kr-virtual', accountId: account, price: '71000', quantity: '3', currency: 'KRW' });
});

// 보안 점검 5회차 S-21: a 500 can come after trade stored the order, so pressing again must reuse the id.
test('after a server error the same id goes again, and the answer follows the order until it fills', async ({ page }) => {
  await stockScreen(page, { cash: '9000000' });
  const sent: Record<string, unknown>[] = [];
  await page.route('**/api/v1/orders', (route) => {
    sent.push(route.request().postDataJSON());
    if (sent.length === 1) return route.fulfill({ status: 500, json: { code: 'INTERNAL_ERROR', message: '잠시 후 다시 시도해 주세요.', requestId: 't' } });
    return route.fulfill({ json: tradeOrder('ACCEPTED', { replayed: true }) });
  });
  await page.route('**/api/v1/orders/o10', (route) =>
    route.fulfill({ json: tradeOrder('FILLED', { filledQuantity: '3', avgFillPrice: '71000' }) }),
  );
  const sheet = await toConfirm(page, '3');
  await sheet.getByRole('button', { name: '매수하기' }).click();
  await sheet.getByRole('button', { name: '같은 주문으로 다시 보내기' }).click();
  await expect(sheet.getByText('이미 받은 주문이에요 · 같은 주문을 또 만들지 않았어요')).toBeVisible();
  await expect(sheet.getByRole('heading', { name: '삼성전자 3주를 샀어요' })).toBeVisible();
  await expect(sheet.getByText('71,000원에 체결됐어요')).toBeVisible();
  expect(sent).toHaveLength(2);
  expect(sent[0].clientOrderId).toBe(sent[1].clientOrderId);
});

// 보안 점검 9회차 S-25: going back a step without changing anything is not a new order.
test('after a server error, stepping back and forward keeps the same id', async ({ page }) => {
  await stockScreen(page, { cash: '9000000' });
  const sent: Record<string, unknown>[] = [];
  await page.route('**/api/v1/orders', (route) => {
    sent.push(route.request().postDataJSON());
    return route.fulfill({ status: 500, json: { code: 'INTERNAL_ERROR', message: '잠시 후 다시 시도해 주세요.', requestId: 't' } });
  });
  const sheet = await toConfirm(page, '3');
  await sheet.getByRole('button', { name: '매수하기' }).click();
  await expect(sheet.getByRole('button', { name: '같은 주문으로 다시 보내기' })).toBeVisible();
  await sheet.getByLabel('주문 단계').getByRole('button', { name: '수량' }).click();
  await sheet.getByRole('button', { name: '다음' }).click();
  await sheet.getByRole('button', { name: /매수하기|같은 주문으로 다시 보내기/ }).click();
  await expect.poll(() => sent.length).toBe(2);
  expect(sent[0].clientOrderId).toBe(sent[1].clientOrderId);
});

test('a buy over half of the order cash asks once more (A2)', async ({ page }) => {
  await stockScreen(page, { cash: '1000000' });
  let sent = 0;
  await page.route('**/api/v1/orders', (route) => {
    sent += 1;
    return route.fulfill({ json: tradeOrder('ACCEPTED') });
  });
  const sheet = await toConfirm(page, '10');
  await sheet.getByRole('button', { name: '매수하기' }).click();
  await expect(sheet.getByRole('heading', { name: '주문 가능 금액의 절반이 넘어요' })).toBeVisible();
  expect(sent).toBe(0);
  await sheet.getByRole('button', { name: '그래도 매수하기' }).click();
  await expect(sheet.getByRole('heading', { name: '주문을 받았어요' })).toBeVisible();
});

test('a limit price far from the current price gets one warning line, never a block (A2)', async ({ page }) => {
  await stockScreen(page, { cash: '9000000' });
  const sheet = await toConfirm(page, '1', '60000');
  await expect(sheet.getByText('지금 가격 71,000원보다 15% 낮아요', { exact: false })).toBeVisible();
  await expect(sheet.getByRole('button', { name: '매수하기' })).toBeEnabled();
});

test('too many shares: the shortfall and the largest quantity, with a button to use it', async ({ page }) => {
  await stockScreen(page, { cash: '1000000' });
  await page.goto('/instruments/KRX/005930');
  const sheet = page.getByLabel('주문', { exact: true });
  await sheet.getByRole('button', { name: '다음' }).click();
  await sheet.getByLabel('수량').fill('20');
  await expect(sheet.getByText('부족해요 · 지금은 최대 14주까지 살 수 있어요', { exact: false })).toBeVisible();
  await sheet.getByRole('button', { name: '최대 14주로 바꾸기' }).click();
  await expect(sheet.getByLabel('수량')).toHaveValue('14');
});

test('a price off the tick offers the two valid prices', async ({ page }) => {
  await stockScreen(page);
  await page.goto('/instruments/KRX/005930');
  const sheet = page.getByLabel('주문', { exact: true });
  await sheet.getByLabel('지정가 (원)').fill('71050');
  await expect(sheet.getByText('이 가격대는 100원 단위로 주문할 수 있어요')).toBeVisible();
  await sheet.getByRole('button', { name: '71,100원으로' }).click();
  await expect(sheet.getByLabel('지정가 (원)')).toHaveValue('71,100');
});

test('a waiting order can be canceled from 주문 내역, and the home shows how many wait', async ({ page }) => {
  await stockScreen(page);
  const waiting = { orderId: 'o9', symbol: '005930', exchange: 'KRX', side: 'BUY', orderType: 'LIMIT', quantity: '1',
    limitPrice: '60000', status: 'ACCEPTED', rejectCode: null, filledQuantity: '0', averageFillPrice: null, acceptedAt: '2026-12-09T01:00:00Z' };
  await page.route('**/api/v1/accounts/orders?*', (route) => route.fulfill({ json: { orders: [waiting] } }));
  let canceled = false;
  await page.route('**/api/v1/orders/o9/cancel', (route) => {
    canceled = true;
    return route.fulfill({ json: { ...waiting, status: 'CANCELED' } });
  });
  await page.goto('/');
  await expect(page.getByLabel('보유 종목').getByText(/현재가는 내 계좌에만 보여요/)).toBeVisible();
  await page.getByRole('link', { name: /기다리는 주문 1건/ }).click();
  await page.getByLabel('주문 목록').getByRole('button', { name: '취소' }).click();
  await expect.poll(() => canceled).toBe(true);
});
