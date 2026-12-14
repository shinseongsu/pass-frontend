'use client';
import { useCallback, useEffect, useState } from 'react';
import type { ApiError, ApiResult } from '@pass/api-client';

export type Loaded<T> =
  | { status: 'loading' }
  | { status: 'ok'; data: T }
  | { status: 'error'; error: ApiError };

/** Loads one admin read on mount and again on `reload()` (after an action). An error keeps the panel, with its message. */
export function useAdminData<T>(load: (signal: AbortSignal) => Promise<ApiResult<T>>) {
  const [state, setState] = useState<Loaded<T>>({ status: 'loading' });
  const [round, setRound] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal).then((result) => {
      if (controller.signal.aborted) return;
      setState(result.ok ? { status: 'ok', data: result.data } : { status: 'error', error: result.error });
    });
    return () => controller.abort();
  }, [load, round]);

  const reload = useCallback(() => setRound((value) => value + 1), []);
  return { state, reload };
}
