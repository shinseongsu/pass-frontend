'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useSetAtom } from 'jotai';
import { login, resendVerification } from '@pass/api-client';
import { sessionAtom } from '@pass/state';
import { Button } from '@pass/ds-web';
import { AuthFrame } from './auth-frame';
import { SocialButtons } from './social-buttons';
import { Field, FormAlert } from './fields';
import { safeNext, useSubmit } from './use-submit';

const notices: Record<string, string> = {
  'signed-out': '로그아웃됐어요.',
  expired: '로그인이 만료됐어요. 다시 로그인해 주세요.',
  reset: '새 비밀번호로 로그인해 주세요.',
  verified: '이메일 확인을 마쳤어요. 로그인해 주세요.',
  'social-cancelled': '소셜 로그인을 취소했어요.',
  'social-state': '로그인 요청이 만료됐어요. 다시 시도해 주세요.',
  'social-code': '로그인 요청이 만료됐어요. 다시 시도해 주세요.',
  'social-provider': '소셜 로그인을 확인하지 못했어요. 잠시 뒤 다시 시도해 주세요.',
  'social-unavailable': '이 계정으로는 로그인할 수 없어요.',
  withdrawn: '탈퇴했어요. 그동안 이용해 주셔서 고마워요.',
};

export function LoginForm({ next, notice }: { next?: string; notice?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [resent, setResent] = useState(false);
  const { pending, error, run } = useSubmit();
  const setSession = useSetAtom(sessionAtom);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setResent(false);
    const result = await run(() => login(email, password));
    if (!result.ok) return;
    // The next screen asks the server again instead of trusting an older answer.
    setSession({ status: 'checking' });
    router.replace(safeNext(next));
  };

  const resend = async () => {
    await resendVerification(email);
    setResent(true);
  };

  return (
    <AuthFrame
      title="로그인"
      description="가입한 이메일과 비밀번호를 입력해 주세요."
      links={
        <>
          <Link href="/signup">회원가입</Link>
          <Link href="/reset-password">비밀번호 재설정</Link>
        </>
      }
    >
      <form className="auth-form" onSubmit={submit} noValidate>
        <FormAlert error={error} info={!error && notice ? notices[notice] : null}>
          {error?.code === 'EMAIL_NOT_VERIFIED' && !resent && (
            <button type="button" className="auth-inline-link" onClick={resend}>
              확인 메일 다시 받기
            </button>
          )}
        </FormAlert>
        {resent && <FormAlert info="확인 메일을 보냈어요. 받은편지함을 확인해 주세요." />}
        <Field
          id="login-email"
          label="이메일"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <Field
          id="login-password"
          label="비밀번호"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
        <Button type="submit" className="auth-submit" disabled={pending || !email || !password}>
          {pending ? '확인 중' : '로그인'}
        </Button>
      </form>
      <SocialButtons next={safeNext(next)} />
    </AuthFrame>
  );
}
