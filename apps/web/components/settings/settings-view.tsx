'use client';
import { useCallback, useEffect, useState } from 'react';
import {
  fetchLoginMethods,
  providerLabel,
  type ApiError,
  type LoginMethods,
  type SocialProvider,
} from '@pass/api-client';
import { FormAlert } from '@/components/auth/fields';
import { AppShell } from '@/components/layout/app-shell';
import { AccountRules } from './account-rules';
import { LoginMethodList } from './login-methods';
import { PasswordChange } from './password-change';
import { Withdrawal } from './withdrawal';

const linkErrors: Record<string, string> = {
  'already-linked': '그 계정은 이미 다른 사용자와 연결되어 있어요.',
  'provider-taken': '같은 서비스의 다른 계정이 이미 연결되어 있어요. 먼저 해제해 주세요.',
  cancelled: '연결을 취소했어요.',
  state: '연결 요청이 만료됐어요. 다시 시도해 주세요.',
  provider: '연결을 확인하지 못했어요. 잠시 뒤 다시 시도해 주세요.',
};

/** The logged-in user's own account: the virtual account rules, how they log in, their password, and leaving. */
export function SettingsView({ linked, error }: { linked?: string; error?: string }) {
  const [methods, setMethods] = useState<LoginMethods | null>(null);
  const [loadError, setLoadError] = useState<ApiError | null>(null);

  const [version, setVersion] = useState(0);
  const reload = useCallback(() => setVersion((value) => value + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    void fetchLoginMethods({ signal: controller.signal }).then((result) => {
      if (controller.signal.aborted) return;
      if (result.ok) setMethods(result.data);
      else setLoadError(result.error);
    });
    return () => controller.abort();
  }, [version]);

  const linkedLabel =
    linked && linked in providerLabel ? providerLabel[linked as SocialProvider] : null;
  return (
    <AppShell>
      <div className="settings-column">
        <h1 className="page-title">내 정보</h1>
        {linkedLabel && <FormAlert info={`${linkedLabel} 계정을 연결했어요.`} />}
        {error && (
          <FormAlert
            error={{
              code: error,
              message: linkErrors[error] ?? linkErrors.provider,
              requestId: '',
            }}
          />
        )}
        <FormAlert error={loadError} />
        <AccountRules />
        {methods && (
          <>
            <LoginMethodList methods={methods} onChanged={reload} />
            {methods.hasPassword && <PasswordChange />}
            <Withdrawal hasPassword={methods.hasPassword} />
          </>
        )}
      </div>
    </AppShell>
  );
}
