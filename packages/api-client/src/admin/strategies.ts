import { adminCall } from '../operator';
import type { CallOptions } from '../http';
import type { StrategyList, StrategyRun, Strategy } from '../strategies';
import type { AdminActionResult } from './risk';

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

/** Every user's strategies, newest first (07 A6 관리자). */
export const fetchAdminStrategies = (base: Base = {}) => adminCall<StrategyList>('/admin/v1/strategies', base);

export const fetchAdminStrategyRuns = (base: Base = {}) => adminCall<{ runs: StrategyRun[] }>('/admin/v1/strategies/runs', base);

/** Turns one user's strategy off with a reason (audited). Stopping all is the kill switch's STRATEGIES scope. */
export const adminDisableStrategy = (id: string, reason: string, base: Base = {}) =>
  adminCall<AdminActionResult<Strategy>>(`/admin/v1/strategies/${encodeURIComponent(id)}/disable`, {
    ...base,
    method: 'POST',
    body: { reason },
  });
