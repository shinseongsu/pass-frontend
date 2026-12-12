'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { operatorLogin, type ApiError } from '@pass/api-client';
import { Button } from '@pass/ds-web';
import * as styles from '@/styles/login.css';

const notices: Record<string, string> = {
  'signed-out': '로그아웃되었습니다.',
};

/**
 * Only same-site paths are followed after login. Browsers drop tabs and line breaks and read `\` as `/`
 * (`/\t/evil` becomes `//evil`), so spaces, control characters and backslashes are refused outright.
 */
const SAFE_NEXT = /^\/(?!\/)[^\\\s\x00-\x1f\x7f]*$/;
const safeNext = (next?: string) => (next && next.length <= 512 && SAFE_NEXT.test(next) ? next : '/');

/** ID + password + the 6-digit code from the authenticator app, every time (09-회원-가상계좌.md 16장). */
export function LoginForm({ next, notice }: { next?: string; notice?: string }) {
  const router = useRouter();
  const [form, setForm] = useState({ loginId: '', password: '', otp: '' });
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const set = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setForm({
      ...form,
      [key]: key === 'otp' ? event.target.value.replace(/\D/g, '').slice(0, 6) : event.target.value,
    });

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError(null);
    const result = await operatorLogin(form.loginId, form.password, form.otp);
    setPending(false);
    if (result.ok) return router.replace(safeNext(next));
    setError(result.error);
    setForm((value) => ({ ...value, otp: '' }));
  };

  return (
    <main className={styles.page}>
      <div className={styles.column}>
        <p className={styles.brand}>
          pass <span className={styles.brandNote}>관리자</span>
        </p>
        <section className={styles.card} aria-labelledby="login-title">
          <div>
            <h1 id="login-title" className={styles.title}>
              운영자 로그인
            </h1>
            <p className={styles.lead}>
              운영자 계정과 OTP 앱의 6자리 번호가 필요합니다. 고객 계정으로는 들어올 수 없습니다.
            </p>
          </div>
          <form className={styles.form} onSubmit={submit} noValidate>
            {error && (
              <p className={styles.alert} role="alert">
                {error.message}
              </p>
            )}
            {!error && notice && notices[notice] && (
              <p className={styles.info} role="status">
                {notices[notice]}
              </p>
            )}
            <label className={styles.field}>
              운영자 ID
              <input
                className={styles.input}
                autoComplete="username"
                value={form.loginId}
                onChange={set('loginId')}
              />
            </label>
            <label className={styles.field}>
              비밀번호
              <input
                className={styles.input}
                type="password"
                autoComplete="current-password"
                value={form.password}
                onChange={set('password')}
              />
            </label>
            <label className={styles.field}>
              OTP 6자리
              <input
                className={styles.otp}
                inputMode="numeric"
                autoComplete="one-time-code"
                value={form.otp}
                onChange={set('otp')}
              />
            </label>
            <Button
              type="submit"
              className={styles.submit}
              disabled={pending || !form.loginId || !form.password || form.otp.length !== 6}
            >
              {pending ? '확인 중' : '로그인'}
            </Button>
          </form>
        </section>
        <p className={styles.note}>
          5번 틀리면 잠기고, 잠금은 서버에서만 풀 수 있습니다. 30분 동안 쓰지 않으면 로그아웃됩니다.
        </p>
      </div>
    </main>
  );
}
