import type { InputHTMLAttributes } from 'react';
import type { ApiError } from '@pass/api-client';

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string };

/** A labelled input. The hint is tied to the input so screen readers read it too. */
export function Field({ label, hint, id, ...input }: FieldProps) {
  const hintId = hint && id ? `${id}-hint` : undefined;
  return (
    <label className="auth-field" htmlFor={id}>
      <span>{label}</span>
      <input id={id} aria-describedby={hintId} {...input} />
      {hint && <small id={hintId}>{hint}</small>}
    </label>
  );
}

type AlertProps = { error?: ApiError | null; info?: React.ReactNode; children?: React.ReactNode };

/** A refusal from the server (its request number folded away) or a calm notice. */
export function FormAlert({ error, info, children }: AlertProps) {
  if (error) {
    return (
      <div className="auth-alert" role="alert">
        <strong>{error.message}</strong>
        {children}
        {error.requestId && (
          <details className="error-details">
            <summary>오류 확인 번호</summary>
            <span className="request-id">{error.requestId}</span>
          </details>
        )}
      </div>
    );
  }
  if (!info) return null;
  return (
    <div className="auth-alert info" role="status">
      {info}
      {children}
    </div>
  );
}
