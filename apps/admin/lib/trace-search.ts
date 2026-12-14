// 추적 (15단계, 08 11.6): one trace ID (W3C, 32 hex) finds every server's log lines in HyperDX; an order ID (UUID) finds
// the lines that name it. Only these two shapes go into the search, so nothing typed can change the query.
const TRACE_ID = /^[0-9a-f]{32}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const DAY = 24 * 60 * 60 * 1000;

export type TraceQuery = { kind: 'trace' | 'order'; where: string };

export function traceQuery(input: string): TraceQuery | null {
  const id = input.trim().toLowerCase();
  if (TRACE_ID.test(id)) return { kind: 'trace', where: `TraceId = '${id}'` };
  if (UUID.test(id)) {
    return { kind: 'order', where: `positionCaseInsensitive(Body, '${id}') > 0 OR has(mapValues(LogAttributes), '${id}')` };
  }
  return null;
}

/** HyperDX search page: SQL filter, the last [days] days, not live (so the result stays put). */
export function hyperdxSearchUrl(base: string, query: TraceQuery, now = Date.now(), days = 3): string {
  const params = new URLSearchParams({
    whereLanguage: 'sql',
    where: query.where,
    isLive: 'false',
    from: String(now - days * DAY),
    to: String(now),
  });
  return `${base.replace(/\/$/, '')}/search?${params.toString()}`;
}
