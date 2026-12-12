'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { resendVerification, verifyEmail } from '@pass/api-client';
import { Button } from '@pass/ds-web';
import { AuthFrame } from './auth-frame';
import { Field, FormAlert } from './fields';
import { useSubmit } from './use-submit';

/**
 * Confirms the address only when the user presses the button: mail scanners that open links
 * must not use up the one-time token.
 */
export function VerifyEmail({ token }: { token: string }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [resent, setResent] = useState(false);
  const { pending, error, run } = useSubmit();

  const confirm = async () => {
    const result = await run(() => verifyEmail(token));
    if (result.ok) router.replace('/login?notice=verified');
  };

  const resend = async (event: React.FormEvent) => {
    event.preventDefault();
    await resendVerification(email);
    setResent(true);
  };

  if (!token || error) {
    return (
      <AuthFrame
        title="링크를 쓸 수 없어요"
        description="링크가 만료됐거나 이미 쓰였어요. 가입한 이메일로 새 링크를 받아 주세요."
        links={<Link href="/login">로그인 화면으로</Link>}
      >
        <form className="auth-form" onSubmit={resend} noValidate>
          {resent && <FormAlert info="가입을 마치지 않은 이메일이라면 새 링크를 보냈어요." />}
          <Field
            id="verify-email"
            label="이메일"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button type="submit" variant="secondary" disabled={!email || resent}>
            확인 메일 다시 받기
          </Button>
        </form>
      </AuthFrame>
    );
  }

  return (
    <AuthFrame
      title="이메일 주소 확인"
      description="아래 버튼을 누르면 가입이 끝나고 로그인할 수 있어요."
    >
      <Button className="auth-submit" onClick={confirm} disabled={pending}>
        {pending ? '확인 중' : '이메일 확인하기'}
      </Button>
    </AuthFrame>
  );
}
