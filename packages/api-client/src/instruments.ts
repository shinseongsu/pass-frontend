import { callApi, type ApiResult, type CallOptions } from './http';

export type InstrumentHit = {
  instrumentId: number;
  market: 'DOMESTIC' | 'OVERSEAS';
  exchange: string;
  symbol: string;
  nameKo: string;
  nameEn: string | null;
  type: string;
  listed: boolean;
};
export type TickBand = { from: string; to: string | null; tick: string };
export type InstrumentDetail = {
  instrument: InstrumentHit & { stdCode: string | null; currency: string; tradingHalted: boolean };
  tickBands: TickBand[];
  priceLimit: { kind: 'PERCENT_OF_BASE' | 'NONE'; rate: number | string | null } | null;
};
export type MarketSession = {
  session: string;
  opensAt: string;
  closesAt: string;
  opensAtLocal: string;
  closesAtLocal: string;
};
export type CalendarDay = {
  market: 'DOMESTIC' | 'US';
  tradeDate: string;
  tradingDay: boolean;
  earlyClose: boolean;
  source: string;
  dst: boolean;
  sessions: MarketSession[];
};
export type SearchResult = { hits: InstrumentHit[]; degraded: boolean };

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

/** Instrument search (03-조회-계좌-종목.md 6.4). `degraded` means the search index was down and a simpler match ran. */
export async function searchInstruments(
  query: string,
  options: Base = {},
): Promise<ApiResult<SearchResult>> {
  const result = await callApi<InstrumentHit[]>(
    `/api/v1/instruments/search?q=${encodeURIComponent(query)}&limit=20`,
    {
      ...options,
      retryLogin: true,
    },
  );
  if (!result.ok) return result;
  return {
    ok: true,
    data: { hits: result.data, degraded: result.headers?.get('X-Search-Degraded') === 'true' },
  };
}

export const fetchInstrument = (exchange: string, symbol: string, options: Base = {}) =>
  callApi<InstrumentDetail>(`/api/v1/instruments/${encodeURIComponent(exchange)}/${encodeURIComponent(symbol)}`, {
    ...options,
    retryLogin: true,
  });

export const fetchCalendar = (
  market: 'DOMESTIC' | 'US',
  from: string,
  to: string,
  options: Base = {},
) =>
  callApi<CalendarDay[]>(`/api/v1/calendar?market=${market}&from=${from}&to=${to}`, {
    ...options,
    retryLogin: true,
  });
