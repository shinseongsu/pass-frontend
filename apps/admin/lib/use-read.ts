'use client';
import { useEffect, useState } from 'react';
import type { ApiResult } from '@pass/api-client';
import type { Loaded } from './use-admin-data';

export type ReadState<T> = Loaded<T> | { status: 'idle' };
type Load<T> = (signal: AbortSignal) => Promise<ApiResult<T>>;

// One request per `load`, also when React runs the effect twice (development Strict Mode): every request is one audit
// line on the server, so a repeated effect must not ask again. Entries go with their `load` (WeakMap).
const asked = new WeakMap<object, Promise<ApiResult<unknown>>>();

function ask<T>(load: Load<T>): Promise<ApiResult<T>> {
  let running = asked.get(load) as Promise<ApiResult<T>> | undefined;
  if (!running) {
    running = load(new AbortController().signal);
    asked.set(load, running);
  }
  return running;
}

/**
 * One customer lookup (02 6.3.1). `load` is null until there is something to ask (a reason, a chosen member), then it is
 * asked once per `load` — callers keep `load` stable with useCallback. An answer that arrives after the screen moved on
 * is dropped (the request is not cancelled: the server has already written its line).
 */
export function useRead<T>(load: Load<T> | null): ReadState<T> {
  const [result, setResult] = useState<{ from: unknown; state: Loaded<T> } | null>(null);
  useEffect(() => {
    if (!load) return;
    let live = true;
    void ask(load).then((answer) => {
      if (!live) return;
      const state: Loaded<T> = answer.ok ? { status: 'ok', data: answer.data } : { status: 'error', error: answer.error };
      setResult({ from: load, state });
    });
    return () => {
      live = false;
    };
  }, [load]);
  if (!load) return { status: 'idle' };
  if (!result || result.from !== load) return { status: 'loading' };
  return result.state;
}
