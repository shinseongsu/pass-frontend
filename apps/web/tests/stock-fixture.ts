import type { Page } from '@playwright/test';

export const account = '0193a1b2-7c00-7abc-8def-00000000a001';
export const accounts = {
  accounts: [{ accountId: account, broker: 'VIRTUAL', environment: 'kr-virtual', market: 'DOMESTIC', currency: 'KRW', orderEnabled: true }],
  terms: {
    provisional: false,
    openingCash: { DOMESTIC: '10000000' },
    fees: { DOMESTIC: { commissionRate: '0.000140527', sellTaxRate: '0.002' } },
    settlement: 'IMMEDIATE',
    marketOrderBufferRate: '0.05',
  },
};
export const samsung = {
  instrumentId: 1000, market: 'DOMESTIC', exchange: 'KRX', symbol: '005930', nameKo: '삼성전자',
  nameEn: 'Samsung Electronics', type: 'STOCK', listed: true,
};
export const holding = { id: 'h0', symbol: '005930', name: '삼성전자', exchange: 'KRX', currency: 'KRW', quantity: '10',
  availableQuantity: '10', averagePrice: '70000', currentPrice: '71000', purchaseAmount: '700000', valuation: '710000',
  profit: '10000', profitRate: '1.43', priceChangeRate: null, priceStatus: 'OWNER_ONLY' };
export const balance = (cash = '1000000') => ({ environment: 'kr-virtual', currency: 'KRW', updatedAt: '2026-12-09T01:00:00Z',
  notices: [], holdings: [holding],
  summary: { valuation: '710000', purchaseAmount: '700000', profit: '10000', profitRate: null, cash, totalAssets: String(Number(cash) + 710000) } });
export const quote = { key: 'DOMESTIC:005930', market: 'DOMESTIC', exchange: null, symbol: '005930', currency: 'KRW',
  price: '71000', prevClose: '70000', change: '1000', changeRate: '1.43', open: '70500', high: '71500', low: '70200',
  volume: '1200', fetchedAt: '2026-12-09T01:00:00Z', source: 'KIS_REST', sourceId: 'KIS', attribution: '한국투자증권 모의투자',
  ageMillis: 2000, cached: true, state: 'LIVE' };
export const limits = { market: 'DOMESTIC', provisional: false, today: { tradeDate: '2026-12-09', orderCount: 2, buyAmountKrw: '0' },
  limits: { maxOrderAmountKrw: '1000000', maxOrderQty: '1000', maxDailyOrderCount: 50, maxDailyBuyAmountKrw: '5000000', maxPriceDeviationPct: '5' } };
const detail = { instrument: { ...samsung, stdCode: null, currency: 'KRW', tradingHalted: false },
  tickBands: [{ from: '0', to: '50000', tick: '50' }, { from: '50000', to: '200000', tick: '100' }, { from: '200000', to: null, tick: '500' }],
  priceLimit: { kind: 'PERCENT_OF_BASE', rate: '30' } };

/** The stock screen of 삼성전자 with a quote, a holding and limits. Pass `orders` to see what was sent. */
export async function stockScreen(page: Page, options: { cash?: string; quote?: object } = {}) {
  await page.route('**/api/v1/accounts', (route) => route.fulfill({ json: accounts }));
  await page.route('**/api/v1/accounts/balance?*', (route) => route.fulfill({ json: balance(options.cash) }));
  await page.route('**/api/v1/accounts/orders?*', (route) => route.fulfill({ json: { orders: [] } }));
  await page.route('**/api/v1/risk/limits?*', (route) => route.fulfill({ json: limits }));
  await page.route('**/api/v1/instruments/KRX/005930', (route) => route.fulfill({ json: detail }));
  await page.route('**/api/v1/calendar?*', (route) => route.fulfill({ json: [] }));
  await page.route('**/api/v1/market/quotes/**', (route) => route.fulfill({ json: { ...quote, ...options.quote } }));
}

export const tradeOrder = (status: string, extra: object = {}) => ({ orderId: 'o10', clientOrderId: 'x', accountId: account,
  environment: 'kr-virtual', symbol: '005930', side: 'BUY', orderType: 'LIMIT', quantity: '3', price: '71000', status,
  rejectKind: null, rejectCode: null, message: null, filledQuantity: '0', avgFillPrice: null, replayed: false, ...extra });
