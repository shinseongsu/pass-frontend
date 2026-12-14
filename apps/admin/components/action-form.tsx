'use client';
import { useState } from 'react';
import type { AdminActionResult, ApiResult } from '@pass/api-client';
import { Button } from '@pass/ds-web';
import { short } from './loaded';
import * as styles from '@/styles/panel.css';

type Props<T> = {
  label: string;
  /** The action always needs the OTP again (02 6.3). Others show the field only if the server asks (428). */
  otp?: boolean;
  variant?: 'primary' | 'secondary';
  run: (reason: string, otp: string) => Promise<ApiResult<AdminActionResult<T>>>;
  /** What the server did, in one short phrase after "처리했어요" (e.g. 원장 대사 "21계좌 확인 · 차이 0개"). */
  describe?: (answer: T) => string;
  onDone?: () => void;
  /** Called with the server's code when it refused, e.g. to read the list again after `VERSION_CHANGED` (아키텍처 Q-13). */
  onRefused?: (code: string) => void;
};

/**
 * One audited admin action: a reason (1~200자, it goes into the audit line), the OTP when needed, one button.
 * After an answer the OTP field is cleared, since each number works once.
 */
export function ActionForm<T = unknown>({
  label,
  otp: needsOtp = false,
  variant = 'secondary',
  run,
  describe,
  onDone,
  onRefused,
}: Props<T>) {
  const [reason, setReason] = useState('');
  const [otp, setOtp] = useState('');
  // Shown when the action always needs it, or once the server asked for it (428).
  const [serverAsked, setServerAsked] = useState(false);
  const askOtp = needsOtp || serverAsked;
  const [pending, setPending] = useState(false);
  const [note, setNote] = useState<{ kind: 'error' | 'done'; text: string } | null>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setPending(true);
    setNote(null);
    const result = await run(reason.trim(), otp);
    setPending(false);
    setOtp('');
    if (result.ok) {
      setReason('');
      const what = describe ? ` · ${describe(result.data.answer)}` : '';
      setNote({ kind: 'done', text: `처리했어요${what} · 기록 ${short(result.data.operationId)}` });
      onDone?.();
      return;
    }
    if (result.error.code === 'STEP_UP_REQUIRED') setServerAsked(true);
    setNote({ kind: 'error', text: result.error.message });
    onRefused?.(result.error.code);
  };

  const ready = reason.trim().length > 0 && (!askOtp || otp.length === 6);
  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <label className={styles.field}>
        사유
        <input
          className={styles.reasonInput}
          maxLength={200}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
        />
      </label>
      {askOtp && (
        <label className={styles.field}>
          OTP 6자리
          <input
            className={styles.otpInput}
            inputMode="numeric"
            autoComplete="one-time-code"
            value={otp}
            onChange={(event) => setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))}
          />
        </label>
      )}
      <Button type="submit" size="small" variant={variant} disabled={pending || !ready}>
        {label}
      </Button>
      {note && (
        <p className={styles.message[note.kind]} role={note.kind === 'error' ? 'alert' : 'status'}>
          {note.text}
        </p>
      )}
    </form>
  );
}
