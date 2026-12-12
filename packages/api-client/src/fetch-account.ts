import type { AccountError, AccountSnapshot } from './account';
import type { EnvironmentId } from './environments';
import { callApi } from './http';

export type AccountResult =
  { ok: true; data: AccountSnapshot } | { ok: false; error: AccountError };

type Options = {
  /** '' for same-origin web requests, or an absolute gateway origin for the app. */
  baseUrl?: string;
  signal?: AbortSignal;
};

const connectionFailed: AccountError = {
  code: 'CONNECTION_FAILED',
  message: '계좌 서버에 연결할 수 없습니다. API 서버 실행 상태를 확인한 후 다시 시도해 주세요.',
  requestId: '',
};

function isSnapshot(content: unknown, environment: EnvironmentId): content is AccountSnapshot {
  const value = content as Partial<AccountSnapshot> | null;
  return (
    value?.environment === environment && Array.isArray(value.holdings) && Boolean(value.summary)
  );
}

/**
 * Loads one account snapshot through the gateway. Every failure, an abort included,
 * becomes an AccountError, so callers drop results that arrive after cancelling.
 */
export async function fetchAccount(
  environment: EnvironmentId,
  { baseUrl = '', signal }: Options = {},
): Promise<AccountResult> {
  // An expired login is refreshed once and the request repeated (02-입구-인증-관리.md 6.1.3).
  const result = await callApi<unknown>(`/api/account?environment=${environment}`, {
    baseUrl,
    signal,
    retryLogin: true,
  });
  if (!result.ok) {
    if (result.status === 0) return { ok: false, error: connectionFailed };
    return {
      ok: false,
      error: { ...result.error, message: result.error.message || '계좌를 불러오지 못했습니다.' },
    };
  }
  if (!isSnapshot(result.data, environment)) return { ok: false, error: connectionFailed };
  return { ok: true, data: result.data };
}
