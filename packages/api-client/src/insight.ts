import { callApi, type CallOptions } from './http';

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

/** A stock as insight shows it; `exchange` and `name` are null when the instrument list does not have it now. */
export type DisclosureStock = { market: 'DOMESTIC' | 'OVERSEAS'; symbol: string; exchange: string | null; name: string | null };

/** One public disclosure (07 C6). `source`: DART (국내) or EDGAR (미국); `url` opens the source's own page. */
export type Disclosure = {
  docId: string;
  source: 'DART' | 'EDGAR';
  title: string;
  stocks: DisclosureStock[];
  companyName: string | null;
  publishedAt: string;
  url: string;
  /** The matching part of the text, only in search answers. */
  snippet?: string | null;
};

/** `degraded`: the search server did not answer and only titles were searched. */
export type DisclosureList = { items: Disclosure[]; degraded: boolean };

/** `textShown` false: the source's text is not shown here (DART, until the user decides); read it on the source page. */
export type DisclosureDetail = Omit<Disclosure, 'snippet'> & { body: string; textShown: boolean };

export type GraphStock = { market: string; symbol: string; name: string | null; exchange: string | null };

export type GraphDocument = { docId: string; title: string; publishedAt: string; symbol: string | null; url: string | null };

/** A dividend or split from the 권리 schedule (07 D8), as the graph keeps it. Dates are the market's own (YYYY-MM-DD). */
export type GraphAction = {
  actionId: string;
  type: 'CASH_DIVIDEND' | 'SPLIT' | 'REVERSE_SPLIT' | string;
  status: string;
  recordDate: string | null;
  exDate: string | null;
  effectiveDate: string | null;
  payDate: string | null;
  ratio: string | null;
  cashPerShare: string | null;
  currency: string | null;
};

export type StockGraph = {
  stock: GraphStock;
  company: { key: string; name: string; sectorCode: string | null; sectorName: string | null } | null;
  peers: GraphStock[];
  documents: GraphDocument[];
  peerDocuments: GraphDocument[];
  corporateActions: GraphAction[];
};

/** `available` false: relations could not be read now; the screen keeps the disclosure list. */
export type StockGraphAnswer = { available: boolean; view: StockGraph | null };

export type DisclosureRanking = {
  code: 'DISCLOSURES';
  market: 'DOMESTIC' | 'OVERSEAS';
  windowDays: number;
  items: { rank: number; market: string; symbol: string; name: string | null; count: number }[];
  asOf: string;
};

const opts = (base: Base) => ({ ...base, retryLogin: true });

/** Words in titles and text (Korean and English). Optional stock filter: both market and symbol. */
export const searchDisclosures = (q: string, base: Base = {}, stock?: { market: string; symbol: string }) => {
  const params = new URLSearchParams({ q, limit: '20' });
  if (stock) {
    params.set('market', stock.market);
    params.set('symbol', stock.symbol);
  }
  return callApi<DisclosureList>(`/api/v1/insight/search?${params}`, opts(base));
};

export const fetchDisclosure = (docId: string, base: Base = {}) =>
  callApi<DisclosureDetail>(`/api/v1/insight/documents/${encodeURIComponent(docId)}`, opts(base));

/** 404 STOCK_NOT_FOUND = no disclosures of this stock collected yet. */
export const fetchStockGraph = (market: string, symbol: string, base: Base = {}) =>
  callApi<StockGraphAnswer>(`/api/v1/insight/graph/${encodeURIComponent(market)}/${encodeURIComponent(symbol)}`, opts(base));

/** Stocks with the most disclosures in the last days (not a price ranking). */
export const fetchDisclosureRanking = (market: 'DOMESTIC' | 'OVERSEAS', base: Base = {}) =>
  callApi<DisclosureRanking>(`/api/v1/insight/rankings/DISCLOSURES?market=${market}`, opts(base));
