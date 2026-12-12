'use client';
import { useCallback, useState } from 'react';
import type { ApiError, ApiResult } from '@pass/api-client';

/** Runs one request at a time and keeps its error, so forms can disable the button and show why. */
export function useSubmit() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const run = useCallback(
    async <T>(request: () => Promise<ApiResult<T>>): Promise<ApiResult<T>> => {
      setPending(true);
      setError(null);
      try {
        const result = await request();
        if (!result.ok) setError(result.error);
        return result;
      } finally {
        setPending(false);
      }
    },
    [],
  );

  return { pending, error, setError, run };
}

/**
 * Only same-site paths are followed after login, so a link cannot send people elsewhere.
 * Browsers drop tabs and line breaks and read `\` as `/` (`/\t/evil` becomes `//evil`),
 * so spaces, control characters and backslashes are refused outright.
 */
const SAFE_NEXT = /^\/(?!\/)[^\\\s\x00-\x1f\x7f]*$/;

export function safeNext(next: string | undefined): string {
  return next && next.length <= 512 && SAFE_NEXT.test(next) ? next : '/';
}
