'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useSetAtom } from 'jotai';
import {
  completeSocialSignUp,
  fetchPendingSignUp,
  fetchTerms,
  providerLabel,
  type PendingSignUp,
  type TermsDocument,
} from '@pass/api-client';
import { sessionAtom } from '@pass/state';
import { Button } from '@pass/ds-web';
import { AuthFrame } from './auth-frame';
import { Field, FormAlert } from './fields';
import { TermsList, requiredAgreed, toAgreements } from './terms-list';
import { safeNext, useSubmit } from './use-submit';

/** First social login: the provider confirmed who this is; the user picks a name and agrees to the terms. */
export function SocialSignUp({ next }: { next?: string }) {
  const router = useRouter();
  const setSession = useSetAtom(sessionAtom);
  const [pending, setPending] = useState<PendingSignUp | null | 'expired'>(null);
  const [documents, setDocuments] = useState<TermsDocument[]>([]);
  const [agreed, setAgreed] = useState<Record<string, boolean>>({});
  const [name, setName] = useState('');
  const submit = useSubmit();

  useEffect(() => {
    void fetchPendingSignUp().then((result) => {
      if (!result.ok) return setPending('expired');
      setPending(result.data);
      setName(result.data.name ?? '');
    });
    void fetchTerms().then((result) => result.ok && setDocuments(result.data));
  }, []);

  if (pending === 'expired') {
    return (
      <AuthFrame
        title="가입 시간이 지났어요"
        description="소셜 로그인부터 다시 시작해 주세요. 가입 화면은 10분 동안만 열려 있어요."
        links={<Link href="/login">로그인 화면으로</Link>}
      >
        <span />
      </AuthFrame>
    );
  }

  const finish = async (event: React.FormEvent) => {
    event.preventDefault();
    const result = await submit.run(() =>
      completeSocialSignUp(name, toAgreements(documents, agreed)),
    );
    if (!result.ok) return;
    setSession({ status: 'checking' });
    router.replace(safeNext(next));
  };

  const label = pending ? providerLabel[pending.provider] : '';
  return (
    <AuthFrame
      title={pending ? `${label} 계정으로 가입` : '가입 정보를 불러오는 중'}
      description={
        pending?.email ? `${pending.email} 계정을 확인했어요.` : '계정을 확인했어요.'
      }
      links={<Link href="/login">다른 방법으로 로그인</Link>}
    >
      <form className="auth-form" onSubmit={finish} noValidate>
        <FormAlert error={submit.error} />
        <Field
          id="social-name"
          label="이름"
          autoComplete="nickname"
          maxLength={40}
          value={name}
          onChange={(event) => setName(event.target.value)}
          hint="화면에 보이는 이름입니다. 실명이 아니어도 됩니다."
        />
        <TermsList documents={documents} agreed={agreed} onChange={setAgreed} />
        <Button
          type="submit"
          className="auth-submit"
          disabled={
            !pending || submit.pending || !name.trim() || !requiredAgreed(documents, agreed)
          }
        >
          {submit.pending ? '가입하는 중' : '동의하고 시작하기'}
        </Button>
      </form>
    </AuthFrame>
  );
}
