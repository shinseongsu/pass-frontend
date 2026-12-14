/** Error body shared by the gateway and every server: `{code, message, requestId}`. */
export type ApiError = { code: string; message: string; requestId: string };

export type ApiResult<T> =
  { ok: true; data: T; headers?: Headers } | { ok: false; status: number; error: ApiError };

export type CallOptions = {
  /** '' for same-origin web requests, or an absolute gateway origin for the app. */
  baseUrl?: string;
  signal?: AbortSignal;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
  /** Extra request headers, e.g. `X-Step-Up-Token` for one confirmed action. */
  headers?: Record<string, string>;
};

const offline: ApiError = {
  code: 'CONNECTION_FAILED',
  message: '서버에 연결하지 못했어요. 잠시 뒤 다시 시도해 주세요.',
  requestId: '',
};

/** Codes after which one refresh of the login is worth a try (02-입구-인증-관리.md 6.1.3). */
const refreshable = new Set(['TOKEN_EXPIRED', 'UNAUTHENTICATED']);
const refreshing = new Map<string, Promise<boolean>>();

/** Customers refresh here; the admin screen passes its own path (`/admin/v1/auth/refresh`). */
export const customerRefreshPath = '/api/v1/auth/refresh';

/** One refresh at a time per path: requests that fail together wait for the same refresh. */
export function refreshLogin(baseUrl = '', path = customerRefreshPath): Promise<boolean> {
  const key = `${baseUrl}${path}`;
  let running = refreshing.get(key);
  if (!running) {
    running = fetch(key, { method: 'POST', credentials: 'include', cache: 'no-store' })
      .then((response) => response.ok)
      .catch(() => false)
      .finally(() => refreshing.delete(key));
    refreshing.set(key, running);
  }
  return running;
}

async function send(path: string, options: CallOptions): Promise<Response> {
  const { baseUrl = '', signal, method = 'GET', body, headers: extra } = options;
  const json: Record<string, string> = body === undefined ? {} : { 'Content-Type': 'application/json' };
  return fetch(`${baseUrl}${path}`, {
    method,
    signal,
    cache: 'no-store',
    credentials: 'include',
    headers: { ...json, ...extra },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

async function read<T>(response: Response): Promise<ApiResult<T>> {
  const text = await response.text();
  const content = text ? JSON.parse(text) : null;
  if (response.ok) return { ok: true, data: content as T, headers: response.headers };
  return {
    ok: false,
    status: response.status,
    error: {
      code: content?.code || 'REQUEST_FAILED',
      message: content?.message || '요청을 처리하지 못했어요.',
      requestId: content?.requestId || '',
    },
  };
}

/**
 * Calls the gateway and returns data or a readable error; never throws.
 * With `retryLogin`, a 401 from an expired login refreshes once and repeats the call.
 */
export async function callApi<T>(
  path: string,
  options: CallOptions & { retryLogin?: boolean; refreshPath?: string } = {},
): Promise<ApiResult<T>> {
  try {
    let result = await read<T>(await send(path, options));
    if (
      options.retryLogin &&
      !result.ok &&
      result.status === 401 &&
      refreshable.has(result.error.code) &&
      (await refreshLogin(options.baseUrl, options.refreshPath))
    ) {
      result = await read<T>(await send(path, options));
    }
    return result;
  } catch {
    return { ok: false, status: 0, error: offline };
  }
}

/** Codes meaning "this browser is not logged in any more"; screens send the user to the login page. */
export const signedOutCodes = new Set([
  'UNAUTHENTICATED',
  'TOKEN_EXPIRED',
  'SESSION_EXPIRED',
  'SESSION_REVOKED',
  'REFRESH_INVALID',
]);
