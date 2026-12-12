import { callApi, type CallOptions } from './http';

export type OperatorView = { id: string; loginId: string; displayName: string; roles: string[] };
export type OperatorSession = {
  operator: OperatorView;
  sessionExpiresAt: string;
  idleExpiresAt: string;
};

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;
const base = '/admin/v1/auth';
const refreshPath = `${base}/refresh`;

/**
 * Calls an admin API (`/admin/v1/...`) with the operator login (09-회원-가상계좌.md 16장).
 * An expired access token is refreshed once; an idle or 8-hour-old session is not.
 */
export const adminCall = <T>(path: string, options: CallOptions = {}) =>
  callApi<T>(path, { ...options, retryLogin: true, refreshPath });

export const operatorLogin = (loginId: string, password: string, otp: string, options: Base = {}) =>
  callApi<OperatorSession>(`${base}/login`, {
    ...options,
    method: 'POST',
    body: { loginId, password, otp },
  });

/** The logged-in operator; every admin page asks this (it also counts as activity). */
export const fetchOperator = (options: Base = {}) =>
  adminCall<OperatorSession>(`${base}/me`, options);

export const operatorLogout = (options: Base = {}) =>
  callApi<null>(`${base}/logout`, { ...options, method: 'POST', body: {} });
