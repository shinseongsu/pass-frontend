'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useSetAtom } from 'jotai';
import { withdraw } from '@pass/api-client';
import { sessionAtom } from '@pass/state';
import { Button } from '@pass/ds-web';
import { Field, FormAlert } from '@/components/auth/fields';
import { useSubmit } from '@/components/auth/use-submit';

/**
 * Leaving: personal data is deleted at once and cannot be restored. Password users confirm with the password;
 * social-only users must have logged in within the last 10 minutes (the server checks both).
 */
export function Withdrawal({ hasPassword }: { hasPassword: boolean }) {
  const router = useRouter();
  const setSession = useSetAtom(sessionAtom);
  const [password, setPassword] = useState('');
  const [understood, setUnderstood] = useState(false);
  const { pending, error, run } = useSubmit();

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const result = await run(() => withdraw(hasPassword ? password : null));
    if (!result.ok) return;
    setSession({ status: 'checking' });
    router.replace('/login?notice=withdrawn');
  };

  return (
    <section className="settings-card" aria-labelledby="withdraw-title">
      <h2 id="withdraw-title">회원 탈퇴</h2>
      <p className="settings-note">
        이름·이메일·로그인 방법·기기 기록이 바로 지워지고 되돌릴 수 없어요. 가상 계좌 기록은
        개인정보 없이 보관됩니다.
      </p>
      <form className="auth-form" onSubmit={submit} noValidate>
        <FormAlert error={error} />
        {hasPassword && (
          <Field
            id="withdraw-password"
            label="비밀번호 확인"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        )}
        <label className="terms-row">
          <input
            type="checkbox"
            checked={understood}
            onChange={(e) => setUnderstood(e.target.checked)}
          />
          <span>위 내용을 확인했고 탈퇴합니다</span>
        </label>
        <Button
          type="submit"
          variant="secondary"
          className="danger-button"
          disabled={pending || !understood || (hasPassword && !password)}
        >
          {pending ? '처리 중' : '탈퇴하기'}
        </Button>
      </form>
    </section>
  );
}
