'use client';
import type { Agreement, TermsDocument } from '@pass/api-client';

type Props = {
  documents: TermsDocument[];
  agreed: Record<string, boolean>;
  onChange: (next: Record<string, boolean>) => void;
};

/** Terms to agree to at sign-up. "모두 동의" ticks every document, optional ones included. */
export function TermsList({ documents, agreed, onChange }: Props) {
  const all = documents.length > 0 && documents.every((doc) => agreed[doc.code]);
  const toggleAll = () => onChange(Object.fromEntries(documents.map((doc) => [doc.code, !all])));
  return (
    <fieldset className="terms-list">
      <legend className="sr-only">약관 동의</legend>
      <label className="terms-row all">
        <input type="checkbox" checked={all} onChange={toggleAll} />
        <span>모두 동의</span>
      </label>
      {documents.map((doc) => (
        <label key={doc.code} className="terms-row">
          <input
            type="checkbox"
            checked={Boolean(agreed[doc.code])}
            onChange={(event) => onChange({ ...agreed, [doc.code]: event.target.checked })}
          />
          <span>{doc.title}</span>
          <small>{doc.required ? '필수' : '선택'}</small>
        </label>
      ))}
    </fieldset>
  );
}

export function toAgreements(
  documents: TermsDocument[],
  agreed: Record<string, boolean>,
): Agreement[] {
  return documents.map((doc) => ({
    code: doc.code,
    version: doc.version,
    agreed: Boolean(agreed[doc.code]),
  }));
}

export function requiredAgreed(
  documents: TermsDocument[],
  agreed: Record<string, boolean>,
): boolean {
  return documents.length > 0 && documents.every((doc) => !doc.required || agreed[doc.code]);
}
