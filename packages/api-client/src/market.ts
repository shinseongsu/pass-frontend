import { callApi, type CallOptions } from './http';

/** One current price with where it came from (04-시세.md 6.2, 2-1). Prices are decimal strings. */
export type MarketQuote = {
  key: string;
  market: 'DOMESTIC' | 'OVERSEAS';
  exchange: string | null;
  symbol: string;
  currency: string;
  price: string;
  prevClose: string | null;
  change: string | null;
  changeRate: string | null;
  open: string | null;
  high: string | null;
  low: string | null;
  volume: string | null;
  fetchedAt: string;
  /** How it was read (`KIS_REST`) and the source setting it came from (`KIS`). */
  source: string;
  sourceId: string;
  /** The text the screen must show next to the price (출처 표시). */
  attribution: string;
  ageMillis: number;
  cached: boolean;
  /** Freshness kept by the server (STALE after 10s without a check, CLOSED after the session). */
  state?: QuoteState;
};

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

/**
 * Overseas symbols go as `<exchange>.<ticker>`; instrument-server's exchange codes (NASD, NYSE, AMEX) are accepted.
 * Domestic symbols go as the 6-character code.
 */
export const quotePath = (market: 'DOMESTIC' | 'OVERSEAS', exchange: string, symbol: string) =>
  `/api/v1/market/quotes/${market}/${encodeURIComponent(market === 'DOMESTIC' ? symbol : `${exchange}.${symbol}`)}`;

export const fetchQuote = (
  market: 'DOMESTIC' | 'OVERSEAS',
  exchange: string,
  symbol: string,
  options: Base = {},
) => callApi<MarketQuote>(quotePath(market, exchange, symbol), { ...options, retryLogin: true });

/** SSE address (04-시세.md 6.5). The browser opens it with cookies; the gateway checks the login. */
export const marketStreamPath = '/api/v1/market/stream';

/** `LIVE` 실시간, `STALE` 확인 안 됨, `DELAYED` 지연, `CLOSED` 장 마감 (04 5.1 state). */
export type QuoteState = 'LIVE' | 'STALE' | 'DELAYED' | 'CLOSED';

/** `quote` event: the quote fields plus `snapshot` (true = the latest stored value sent on (re)subscribe). */
export type StreamQuote = Omit<MarketQuote, 'attribution' | 'ageMillis' | 'cached'> & {
  tradedAt: string | null;
  state: QuoteState;
  snapshot: boolean;
};

export type StreamReady = { streamId: string; resync: boolean; serverTime: string };

/** `key` is the same as in the `quote` event (`OVERSEAS:NAS.AAPL`); `symbol` is the URL form (`NAS.AAPL`). */
export type StreamFreshness = {
  key: string;
  market: 'DOMESTIC' | 'OVERSEAS';
  symbol: string;
  state: QuoteState;
};

/** Per symbol: REALTIME, POLLING (느린 갱신), REJECTED (한도 초과 등), PENDING (확인 전). */
export type StreamMode = { market: string; symbol: string; channel: string; mode: string };

/** `DOMESTIC:005930` → `{market, symbol}` as the stream wants it (overseas symbol is `NAS.AAPL`). */
export const streamSymbol = (key: string) => {
  const [market, symbol] = key.split(':', 2) as ['DOMESTIC' | 'OVERSEAS', string];
  return { market, symbol };
};

const exchangeCode: Record<string, string> = { NASD: 'NAS', NYSE: 'NYS', AMEX: 'AMS' };

/**
 * The key market-server uses in events: `DOMESTIC:005930`, `OVERSEAS:NAS.AAPL`. instrument-server's 4-letter exchange
 * codes (NASD, NYSE, AMEX) become the 3-letter ones (04 6.1), so keys from both sides match.
 */
export const quoteKey = (market: 'DOMESTIC' | 'OVERSEAS', exchange: string, symbol: string) =>
  market === 'DOMESTIC'
    ? `${market}:${symbol}`
    : `${market}:${exchangeCode[exchange] ?? exchange}.${symbol}`;

/** Replaces the symbols this SSE connection receives (04 6.2, at most 100). */
export const putStreamSymbols = (streamId: string, keys: string[], options: Base = {}) =>
  callApi<{ symbols: StreamMode[] }>(`/api/v1/market/streams/${encodeURIComponent(streamId)}/symbols`, {
    ...options,
    method: 'PUT',
    body: { symbols: keys.map((key) => ({ ...streamSymbol(key), channels: ['QUOTE'] })) },
    retryLogin: true,
  });
