'use client';
import { useCallback, useEffect, useState } from 'react';
import { useAtomValue, useSetAtom } from 'jotai';
import {
  fetchStrategies,
  fetchStrategyRuns,
  type ApiError,
  type StrategyList,
  type StrategyRun,
} from '@pass/api-client';
import { strategyRefreshAtom } from '@pass/state';

export type StrategiesData = {
  list: StrategyList | null;
  runs: StrategyRun[];
  error: ApiError | null;
  reload: () => void;
};

/** The user's strategies and their recent runs, read again after any change and every 15 seconds. */
export function useStrategies(): StrategiesData {
  const refresh = useAtomValue(strategyRefreshAtom);
  const bump = useSetAtom(strategyRefreshAtom);
  const [list, setList] = useState<StrategyList | null>(null);
  const [runs, setRuns] = useState<StrategyRun[]>([]);
  const [error, setError] = useState<ApiError | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const load = () => {
      void Promise.all([
        fetchStrategies({ signal: controller.signal }),
        fetchStrategyRuns(30, { signal: controller.signal }),
      ]).then(([strategies, history]) => {
        if (controller.signal.aborted) return;
        if (strategies.ok) setList(strategies.data);
        if (history.ok) setRuns(history.data.runs);
        setError(!strategies.ok ? strategies.error : !history.ok ? history.error : null);
      });
    };
    load();
    const timer = window.setInterval(load, 15_000);
    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, [refresh]);

  const reload = useCallback(() => bump((n) => n + 1), [bump]);
  return { list, runs, error, reload };
}
