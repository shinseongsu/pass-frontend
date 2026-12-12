import { callApi, type CallOptions } from './http';
import type { MarketQuote } from './market';

/** One Upbit KRW pair (19-d). `warning` = 유의 종목, `cautions` = 주의 kinds (PRICE_FLUCTUATIONS, ...). */
export type CryptoPair = { symbol: string; nameKo: string; nameEn: string | null; warning: boolean; cautions: string[] };

/** A coin's current price. Same body as a stock quote, market `CRYPTO`. */
export type CoinQuote = Omit<MarketQuote, 'market'> & { market: 'CRYPTO' };

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

/**
 * Upbit KRW pairs. The server answers 503 `NO_SHAREABLE_SOURCE` to users who may not see Upbit data (업비트 약관 제5조);
 * they order by code instead.
 */
export const fetchCryptoPairs = (base: Base = {}) =>
  callApi<{ attribution: string; pairs: CryptoPair[] }>('/api/v1/market/crypto/pairs', { ...base, retryLogin: true });

export const fetchCoinQuote = (symbol: string, base: Base = {}) =>
  callApi<CoinQuote>(`/api/v1/market/quotes/CRYPTO/${encodeURIComponent(symbol)}`, { ...base, retryLogin: true });

/** `KRW-BTC` → `BTC`: the unit of a coin quantity. */
export const coinUnit = (symbol: string) => symbol.replace(/^KRW-/, '');

/** KRW pair shape (contracts `CryptoQuotes.PAIR`). */
export const isPair = (text: string) => /^KRW-[A-Z0-9]{1,15}$/.test(text);

/** Won amounts on screen: cut below one won (C-6, the stored value keeps 8 decimals). */
export const formatWon = (value: string | null | undefined, signed = false) => {
  if (value == null || value === '' || !Number.isFinite(Number(value))) return '—';
  const won = Math.trunc(Number(value));
  const sign = signed && won > 0 ? '+' : '';
  return `${sign}${new Intl.NumberFormat('ko-KR').format(won)}원`;
};

/** Coin quantities: up to 8 decimals, trailing zeros dropped (C-6). */
export const formatCoin = (value: string | null | undefined, symbol: string) => {
  if (value == null || value === '' || !Number.isFinite(Number(value))) return '—';
  return `${new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 8 }).format(Number(value))} ${coinUnit(symbol)}`;
};

/** Decimals of the Upbit KRW price unit at this price (기획 1-1): 150,000,000 → 0, 15.3 → 1, 0.0123 → 4. */
export const priceDecimals = (price: number) => {
  if (price >= 100) return 0;
  if (price >= 10) return 1;
  if (price >= 1) return 2;
  if (price <= 0) return 8;
  return Math.min(8, Math.ceil(-Math.log10(price)) + 2);
};

/** A coin price with the digits its price unit has, never the exchange's `63300000.00000000`. */
export const formatCoinPrice = (value: string | null | undefined) => {
  if (value == null || value === '' || !Number.isFinite(Number(value))) return '—';
  const price = Number(value);
  const digits = priceDecimals(price);
  return `${new Intl.NumberFormat('ko-KR', { minimumFractionDigits: 0, maximumFractionDigits: digits }).format(price)}원`;
};

/** 주의 kinds as a short Korean line (C-9). Unknown kinds stay as sent. */
export const cautionText: Record<string, string> = {
  PRICE_FLUCTUATIONS: '가격 급등락',
  TRADING_VOLUME_SOARING: '거래량 급증',
  DEPOSIT_AMOUNT_SOARING: '입금량 급증',
  GLOBAL_PRICE_DIFFERENCES: '국내외 가격 차이',
  CONCENTRATION_OF_SMALL_ACCOUNTS: '소수 계정 집중',
};
