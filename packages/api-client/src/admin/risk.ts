import { adminCall } from '../operator';
import type { CallOptions } from '../http';

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;

/** Every admin action answers with its audit operation ID (02 6.3); `answer` is the target server's own reply. */
export type AdminActionResult<T = Record<string, unknown>> = {
  operationId: string;
  result: 'SUCCEEDED';
  answer: T;
};

/** One kill switch scope (05 6-9). `version` is what an off request must send back. */
export type KillSwitchState = {
  scope: 'GLOBAL' | 'STRATEGIES';
  on: boolean;
  triggerKind: string;
  version: number;
  changedAt: string;
};
export type KillSwitchBoard = { switches: KillSwitchState[]; unknownOrders: number | null };

export type LimitOverride = {
  scope: string;
  limitKey: string;
  value: string;
  enabled: boolean;
  version: number;
  updatedAt: string;
};
/** Settings per market plus the operator overrides (GLOBAL → MARKET:<market> → USER:<id>). */
export type LimitTable = {
  provisional: boolean;
  keys: string[];
  defaults: Record<string, Record<string, string | number>>;
  overrides: LimitOverride[];
};

const write = (method: 'POST' | 'PUT', body: unknown, base: Base) => ({ ...base, method, body });

export const fetchKillSwitch = (base: Base = {}) => adminCall<KillSwitchBoard>('/admin/v1/kill-switch', base);

/** On needs a reason only; stopping orders is never slowed by an OTP. */
export const killSwitchOn = (scope: string, reason: string, base: Base = {}) =>
  adminCall<AdminActionResult>('/admin/v1/kill-switch/on', write('POST', { scope, reason }, base));

/** Off needs the OTP again and the version the screen showed (409 VERSION_CHANGED otherwise). */
export const killSwitchOff = (
  input: { scope: string; reason: string; expectedVersion: number; otp: string },
  base: Base = {},
) => adminCall<AdminActionResult>('/admin/v1/kill-switch/off', write('POST', input, base));

export const fetchLimits = (base: Base = {}) => adminCall<LimitTable>('/admin/v1/limits', base);

/** `value: null` turns the override off. Every change needs the OTP again. */
export const changeLimit = (
  input: { scope: string; limitKey: string; value: string | null; reason: string; otp: string },
  base: Base = {},
) => adminCall<AdminActionResult>('/admin/v1/limits', write('PUT', input, base));
