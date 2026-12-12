import { callApi, type ApiResult, type CallOptions } from './http';

export type UserView = { id: string; displayName: string; email: string | null; roles: string[] };
export type Session = { user: UserView; sessionExpiresAt: string };
export type LoginResult = Session & { accessExpiresAt: string; newDevice: boolean };
export type TermsDocument = { code: string; version: string; title: string; required: boolean };
export type Agreement = { code: string; version: string; agreed: boolean };
export type SignUpInput = {
  email: string;
  password: string;
  displayName: string;
  agreements: Agreement[];
};

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;
const auth = '/api/v1/auth';
const post = <T>(path: string, body: unknown, options: Base = {}): Promise<ApiResult<T>> =>
  callApi<T>(`${auth}${path}`, { ...options, method: 'POST', body });

/** The logged-in user, refreshing the login once if the access token has expired. */
export const fetchSession = (options: Base = {}) =>
  callApi<Session>(`${auth}/session`, { ...options, retryLogin: true });

export const fetchTerms = (options: Base = {}) =>
  callApi<TermsDocument[]>(`${auth}/terms`, options);

export const signUp = (input: SignUpInput, options?: Base) =>
  post<{ status: string }>('/signup', input, options);

export const verifyEmail = (token: string, options?: Base) =>
  post<{ status: string }>('/email/verify', { token }, options);

export const resendVerification = (email: string, options?: Base) =>
  post<{ status: string }>('/email/verify-request', { email }, options);

export const login = (email: string, password: string, options?: Base) =>
  post<LoginResult>('/login', { email, password }, options);

export const logout = (options?: Base) => post<null>('/logout', {}, options);

export const requestPasswordReset = (email: string, options?: Base) =>
  post<{ status: string }>('/password/reset-request', { email }, options);

export const resetPassword = (token: string, newPassword: string, options?: Base) =>
  post<null>('/password/reset', { token, newPassword }, options);

/** Rules the server enforces too (02 6.2 비밀번호); checked here only to answer sooner. */
export const passwordRule = { minLength: 12, maxLength: 128 } as const;
