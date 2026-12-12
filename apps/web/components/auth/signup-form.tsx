'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  fetchTerms,
  passwordRule,
  resendVerification,
  signUp,
  type TermsDocument,
} from '@pass/api-client';
import { Button } from '@pass/ds-web';
import { AuthFrame } from './auth-frame';
import { SocialButtons } from './social-buttons';
import { Field, FormAlert } from './fields';
import { TermsList, requiredAgreed, toAgreements } from './terms-list';
import { useSubmit } from './use-submit';

export function SignUpForm() {
  const [documents, setDocuments] = useState<TermsDocument[]>([]);
  const [agreed, setAgreed] = useState<Record<string, boolean>>({});
  const [form, setForm] = useState({ email: '', password: '', displayName: '' });
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [resent, setResent] = useState(false);
  const { pending, error, setError, run } = useSubmit();

  useEffect(() => {
    void fetchTerms().then((result) => {
      if (result.ok) setDocuments(result.data);
      else setError(result.error);
    });
  }, [setError]);

  const short = form.password.length > 0 && form.password.length < passwordRule.minLength;
  const ready =
    form.email && form.displayName.trim() && form.password.length >= passwordRule.minLength;
  const set = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [key]: event.target.value });

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const result = await run(() =>
      signUp({ ...form, agreements: toAgreements(documents, agreed) }),
    );
    if (result.ok) setSentTo(form.email.trim());
  };

  if (sentTo) {
    return (
      <AuthFrame
        title="메일을 확인해 주세요"
        description={`${sentTo}(으)로 확인 링크를 보냈어요. 링크를 누르면 가입이 끝나요.`}
        links={<Link href="/login">로그인 화면으로</Link>}
      >
        <FormAlert info="메일이 오지 않으면 스팸함을 확인하거나 다시 받아 주세요. 링크는 24시간 동안 쓸 수 있어요." />
        <Button
          variant="secondary"
          disabled={resent}
          onClick={() => void resendVerification(sentTo).then(() => setResent(true))}
        >
          {resent ? '다시 보냈어요' : '확인 메일 다시 받기'}
        </Button>
      </AuthFrame>
    );
  }

  return (
    <AuthFrame
      title="회원가입"
      description="이메일로 가입하고 가상 계좌로 투자를 연습해 보세요."
      links={
        <>
          이미 계정이 있나요? <Link href="/login">로그인</Link>
        </>
      }
    >
      <form className="auth-form" onSubmit={submit} noValidate>
        <FormAlert error={error} />
        <Field
          id="signup-email"
          label="이메일"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={set('email')}
        />
        <Field
          id="signup-name"
          label="이름"
          autoComplete="nickname"
          maxLength={40}
          value={form.displayName}
          onChange={set('displayName')}
          hint="화면에 보이는 이름입니다. 실명이 아니어도 됩니다."
        />
        <Field
          id="signup-password"
          label="비밀번호"
          type="password"
          autoComplete="new-password"
          maxLength={passwordRule.maxLength}
          value={form.password}
          onChange={set('password')}
          aria-invalid={short}
          hint={`${passwordRule.minLength}자 이상. 긴 문장처럼 기억하기 쉬운 것이 안전합니다.`}
        />
        <TermsList documents={documents} agreed={agreed} onChange={setAgreed} />
        <Button
          type="submit"
          className="auth-submit"
          disabled={pending || !ready || !requiredAgreed(documents, agreed)}
        >
          {pending ? '보내는 중' : '가입하기'}
        </Button>
      </form>
      <SocialButtons />
    </AuthFrame>
  );
}
