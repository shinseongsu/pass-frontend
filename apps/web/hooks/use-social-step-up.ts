'use client';
import { useEffect, useState } from 'react';
import { enableStrategyWithToken, fetchLoginMethods, type ApiError, type SocialProvider } from '@pass/api-client';

const errors: Record<string, string> = {
  'other-account': '이 계정에 연결된 소셜 계정으로 다시 로그인해 주세요',
  cancelled: '소셜 로그인을 그만두어 켜지 않았어요',
};

/**
 * T-6 (사용자 결정 2026-12-13): an account without a password turns a strategy on by logging in again with its social
 * account. Tells which providers can do that, and when the browser comes back with `#stepUp=…&target=…` it turns that
 * strategy on with the one-time token, then wipes the fragment so the token is never kept.
 */
export function useSocialStepUp(onDone: () => void) {
  const [providers, setProviders] = useState<SocialProvider[] | null>(null);
  const [error, setError] = useState<ApiError | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    void fetchLoginMethods({ signal: controller.signal }).then((result) => {
      if (result.ok && !result.data.hasPassword) setProviders(result.data.identities.map((i) => i.provider));
    });
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const failed = new URLSearchParams(window.location.search).get('stepUpError');
    const token = hash.get('stepUp');
    const target = hash.get('target');
    if (token || failed) window.history.replaceState(null, '', window.location.pathname);
    if (failed) {
      const message = errors[failed] ?? '다시 확인하지 못했어요. 한 번 더 해 주세요';
      void Promise.resolve().then(() => setError({ code: 'STEP_UP_FAILED', message, requestId: '' }));
    }
    if (token && target) {
      void enableStrategyWithToken(target, token).then((result) => {
        if (!result.ok) setError(result.error);
        onDone();
      });
    }
    return () => controller.abort();
  }, [onDone]);

  return { socialOnly: providers, error };
}
