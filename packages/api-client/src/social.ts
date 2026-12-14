import { callApi, type CallOptions } from './http';
import type { Agreement, LoginResult } from './auth';

export const socialProviders = ['kakao', 'naver', 'google', 'apple'] as const;
export type SocialProvider = (typeof socialProviders)[number];

export const providerLabel: Record<SocialProvider, string> = {
  kakao: '카카오',
  naver: '네이버',
  google: '구글',
  apple: 'Apple',
};

export type PendingSignUp = { provider: SocialProvider; name: string | null; email: string | null };
export type LinkedIdentity = {
  provider: SocialProvider;
  linkedAt: string;
  lastLoginAt: string | null;
};
export type LoginMethods = {
  email: string | null;
  hasPassword: boolean;
  identities: LinkedIdentity[];
  available: SocialProvider[];
};

type Base = Pick<CallOptions, 'baseUrl' | 'signal'>;
const oauth = '/api/v1/auth/oauth';

/** Providers the server has switched on; the others get no button. */
export const fetchProviders = (options: Base = {}) =>
  callApi<{ provider: SocialProvider }[]>(`${oauth}/providers`, options);

/** Full-page navigation targets: the server answers with a redirect to the provider. */
export const socialLoginUrl = (provider: SocialProvider, next = '/', baseUrl = '') =>
  `${baseUrl}${oauth}/${provider}/authorize?next=${encodeURIComponent(next)}`;

export const socialLinkUrl = (provider: SocialProvider, baseUrl = '') =>
  `${baseUrl}${oauth}/${provider}/link`;

/**
 * T-6: an account without a password confirms turning a strategy on by logging in again with a linked provider. The
 * server sends the browser back to [next] with the one-time token in the fragment (`#stepUp=…&target=…`).
 */
export const socialStepUpUrl = (provider: SocialProvider, target: string, next = '/strategies', baseUrl = '') =>
  `${baseUrl}${oauth}/${provider}/step-up?purpose=STRATEGY_ENABLE&target=${encodeURIComponent(target)}&next=${encodeURIComponent(next)}`;

export const fetchPendingSignUp = (options: Base = {}) =>
  callApi<PendingSignUp>(`${oauth}/pending`, options);

export const completeSocialSignUp = (
  displayName: string,
  agreements: Agreement[],
  options: Base = {},
) =>
  callApi<LoginResult>(`${oauth}/complete`, {
    ...options,
    method: 'POST',
    body: { displayName, agreements },
  });

export const fetchLoginMethods = (options: Base = {}) =>
  callApi<LoginMethods>('/api/v1/me/login-methods', { ...options, retryLogin: true });

export const unlinkProvider = (provider: SocialProvider, options: Base = {}) =>
  callApi<null>(`/api/v1/me/identities/${provider}`, {
    ...options,
    method: 'DELETE',
    retryLogin: true,
  });

/** Withdrawal: password users send their password; social-only users must have logged in recently. */
export const withdraw = (password: string | null, options: Base = {}) =>
  callApi<null>('/api/v1/me', {
    ...options,
    method: 'DELETE',
    body: { password },
    retryLogin: true,
  });

export const changePassword = (currentPassword: string, newPassword: string, options: Base = {}) =>
  callApi<null>('/api/v1/auth/password', {
    ...options,
    method: 'POST',
    body: { currentPassword, newPassword },
    retryLogin: true,
  });
