import { adminCall } from '../operator';
import type { CallOptions } from '../http';
import type { AdminActionResult } from './risk';

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

/** One filing source of insight (07 C6). `configured`: the key (DART) or User-Agent (EDGAR) is set — never its value. */
export type InsightSource = {
  code: 'DART' | 'EDGAR';
  configured: boolean;
  enabled: boolean;
  pollIntervalSec: number;
  cursor: string | null;
  /** DART 020 (오늘 한도), key problems, EDGAR 403: not collected again before this day. */
  pausedUntil: string | null;
  lastRunAt: string | null;
  /** OK, FAILED, SKIPPED (no key), OFF, PAUSED. */
  lastResult: string | null;
  lastError: string | null;
  lastRun: { startedAt: string; finishedAt: string; result: string; fetched: number; inserted: number; errorCode: string | null } | null;
};

export type InsightRun = { source: string; result: string; fetched: number; inserted: number; errorCode: string | null };

const post = (body: unknown, base: Base) => ({ ...base, method: 'POST' as const, body });

export const fetchInsightSources = (base: Base = {}) => adminCall<{ sources: InsightSource[] }>('/admin/v1/insight/sources', base);

/** Collects one source now, like the schedule does. */
export const runInsightSource = (code: string, reason: string, base: Base = {}) =>
  adminCall<AdminActionResult<InsightRun>>(`/admin/v1/insight/sources/${encodeURIComponent(code)}/run`, post({ reason }, base));

/** Makes the search index and graph again from the stored filings. */
export const reindexInsight = (reason: string, base: Base = {}) =>
  adminCall<AdminActionResult<{ documents: number }>>('/admin/v1/insight/reindex', post({ reason }, base));
