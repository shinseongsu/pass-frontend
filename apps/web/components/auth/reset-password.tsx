'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { passwordRule, requestPasswordReset, resetPassword } from '@pass/api-client';
import { Button } from '@pass/ds-web';
import { AuthFrame } from './auth-frame';
import { Field, FormAlert } from './fields';
import { useSubmit } from './use-submit';

/** Without a token: ask for a reset mail. With the token from the mail: set the new password. */
export function ResetPassword({ token }: { token: string }) {
  return token ? <NewPassword token={token} /> : <RequestMail />;
}

function RequestMail() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const { pending, error, run } = useSubmit();

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const result = await run(() => requestPasswordReset(email));
    if (result.ok) setSent(true);
  };

  return (
    <AuthFrame
      title="비밀번호 재설정"
      description="가입한 이메일로 비밀번호를 다시 정하는 링크를 보내 드립니다."
      links={<Link href="/login">로그인 화면으로</Link>}
    >
      <form className="auth-form" onSubmit={submit} noValidate>
        <FormAlert
          error={error}
          info={sent ? '가입된 이메일이라면 30분 동안 쓸 수 있는 링크를 보냈어요.' : null}
        />
        <Field
          id="reset-email"
          label="이메일"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button type="submit" className="auth-submit" disabled={pending || !email}>
          {sent ? '다시 보내기' : '링크 받기'}
        </Button>
      </form>
    </AuthFrame>
  );
}

function NewPassword({ token }: { token: string }) {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const { pending, error, run } = useSubmit();
  const short = password.length > 0 && password.length < passwordRule.minLength;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const result = await run(() => resetPassword(token, password));
    if (result.ok) router.replace('/login?notice=reset');
  };

  return (
    <AuthFrame
      title="새 비밀번호 정하기"
      description="바꾸면 모든 기기에서 로그아웃됩니다."
      links={<Link href="/reset-password">새 링크 받기</Link>}
    >
      <form className="auth-form" onSubmit={submit} noValidate>
        <FormAlert error={error} />
        <Field
          id="reset-password"
          label="새 비밀번호"
          type="password"
          autoComplete="new-password"
          maxLength={passwordRule.maxLength}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          aria-invalid={short}
          hint={`${passwordRule.minLength}자 이상, 지금 쓰는 비밀번호와 달라야 합니다.`}
        />
        <Button
          type="submit"
          className="auth-submit"
          disabled={pending || password.length < passwordRule.minLength}
        >
          {pending ? '바꾸는 중' : '비밀번호 바꾸기'}
        </Button>
      </form>
    </AuthFrame>
  );
}
