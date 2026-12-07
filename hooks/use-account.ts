'use client';

import { useEffect } from 'react';
import { useAtomValue, useSetAtom } from 'jotai';
import {
  environmentAtom,
  hydrateEnvironmentAtom,
  hydratedAtom,
  refreshAtom,
} from '@/state/ui-atoms';
import { accountActionAtom } from '@/state/account-atoms';

export function useAccount() {
  const environment = useAtomValue(environmentAtom);
  const hydrated = useAtomValue(hydratedAtom);
  const version = useAtomValue(refreshAtom);
  const hydrate = useSetAtom(hydrateEnvironmentAtom);
  const dispatch = useSetAtom(accountActionAtom);

  useEffect(() => {
    hydrate();
  }, [hydrate]);
  useEffect(() => {
    if (!hydrated) return;
    const controller = new AbortController();
    let cancelled = false;
    dispatch({ type: 'start', environment });
    async function load() {
      try {
        const response = await fetch(`/api/account?environment=${environment}`, {
          cache: 'no-store',
          signal: controller.signal,
        });
        const content = await response.json();
        if (!response.ok) {
          if (!cancelled)
            dispatch({
              type: 'error',
              error: {
                code: content.code || 'REQUEST_FAILED',
                message: content.message || '계좌를 불러오지 못했습니다.',
                requestId: content.requestId || '',
              },
            });
          return;
        }
        if (
          content.environment !== environment ||
          !Array.isArray(content.holdings) ||
          !content.summary
        ) {
          throw new Error('Unexpected account response');
        }
        if (!cancelled) dispatch({ type: 'success', data: content });
      } catch {
        if (!cancelled)
          dispatch({
            type: 'error',
            error: {
              code: 'CONNECTION_FAILED',
              message:
                '계좌 서버에 연결할 수 없습니다. API 서버 실행 상태를 확인한 후 다시 시도해 주세요.',
              requestId: '',
            },
          });
      }
    }
    void load();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [environment, hydrated, version, dispatch]);
}
