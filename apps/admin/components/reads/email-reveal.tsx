'use client';
import { useState } from 'react';
import { useAtomValue } from 'jotai';
import { revealMemberEmail } from '@pass/api-client';
import { Button } from '@pass/ds-web';
import { readReasonAtom } from '@/lib/read-reason';
import * as panel from '@/styles/panel.css';
import * as styles from '@/styles/reads.css';

/**
 * 이메일 전체 보기 (02 6.3.1): the masked address until the operator types the OTP again; the full one then lives in this
 * component only — never in shared state or storage — and goes when the page does. One audit line, marked OTP.
 */
export function EmailReveal({ userId, masked }: { userId: string; masked: string | null }) {
  const reason = useAtomValue(readReasonAtom);
  const [open, setOpen] = useState(false);
  const [otp, setOtp] = useState('');
  const [email, setEmail] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  if (email) return <span className={panel.mono}>{email}</span>;
  if (!masked) return <span>—</span>;
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError(null);
    const answer = await revealMemberEmail(userId, reason, otp);
    setPending(false);
    setOtp('');
    if (answer.ok) setEmail(answer.data.email);
    else setError(answer.error.message);
  };
  return (
    <span className={styles.filters}>
      <span className={panel.mono}>{masked}</span>
      {!open ? (
        <button type="button" className={styles.rowButton} onClick={() => setOpen(true)}>
          전체 보기
        </button>
      ) : (
        <form className={styles.filters} onSubmit={submit} noValidate>
          <label className={panel.field}>
            OTP 6자리
            <input
              className={panel.otpInput}
              inputMode="numeric"
              autoComplete="one-time-code"
              value={otp}
              onChange={(event) => setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))}
            />
          </label>
          <Button type="submit" size="small" variant="secondary" disabled={pending || otp.length !== 6 || !reason}>
            확인
          </Button>
          {error && (
            <span className={panel.message.error} role="alert">
              {error}
            </span>
          )}
        </form>
      )}
    </span>
  );
}
