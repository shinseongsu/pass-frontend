'use client';
import { useState } from 'react';
import { changePassword, passwordRule } from '@pass/api-client';
import { Button } from '@pass/ds-web';
import { Field, FormAlert } from '@/components/auth/fields';
import { useSubmit } from '@/components/auth/use-submit';

/** Changing the password logs out every other device; this one stays logged in. */
export function PasswordChange() {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [done, setDone] = useState(false);
  const { pending, error, run } = useSubmit();

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setDone(false);
    const result = await run(() => changePassword(current, next));
    if (!result.ok) return;
    setDone(true);
    setCurrent('');
    setNext('');
  };

  return (
    <section className="settings-card" aria-labelledby="password-title">
      <h2 id="password-title">비밀번호 변경</h2>
      <form className="auth-form" onSubmit={submit} noValidate>
        <FormAlert
          error={error}
          info={done ? '비밀번호를 바꿨어요. 다른 기기는 로그아웃됐어요.' : null}
        />
        <Field
          id="password-current"
          label="지금 비밀번호"
          type="password"
          autoComplete="current-password"
          value={current}
          onChange={(e) => setCurrent(e.target.value)}
        />
        <Field
          id="password-new"
          label="새 비밀번호"
          type="password"
          autoComplete="new-password"
          maxLength={passwordRule.maxLength}
          value={next}
          onChange={(e) => setNext(e.target.value)}
          hint={`${passwordRule.minLength}자 이상, 지금 비밀번호와 달라야 합니다.`}
        />
        <Button
          type="submit"
          disabled={pending || !current || next.length < passwordRule.minLength}
        >
          {pending ? '바꾸는 중' : '비밀번호 바꾸기'}
        </Button>
      </form>
    </section>
  );
}
