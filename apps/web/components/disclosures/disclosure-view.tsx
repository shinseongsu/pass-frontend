'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { fetchDisclosure, type ApiError, type DisclosureDetail } from '@pass/api-client';
import { FormAlert } from '@/components/auth/fields';
import { AppShell } from '@/components/layout/app-shell';
import { filedOn, sourceName, stockHref, stockLabel } from '@/lib/insight-text';

/** Long bodies open folded: the first part is enough to tell what the filing is about. */
const FOLD = 3_000;

/**
 * One disclosure (07 C6 `documents/{docId}`): title, company and stock, the day, the text we collected, and the source's own
 * page. The source is always named (출처 표시). Big reports were kept as a title only: the source page has them.
 */
export function DisclosureView({ docId }: { docId: string }) {
  const [doc, setDoc] = useState<DisclosureDetail | null>(null);
  const [error, setError] = useState<ApiError | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    void fetchDisclosure(docId, { signal: controller.signal }).then((answer) => {
      if (controller.signal.aborted) return;
      if (answer.ok) setDoc(answer.data);
      else setError(answer.error);
    });
    return () => controller.abort();
  }, [docId]);

  const body = doc?.body ?? '';
  const shown = open || body.length <= FOLD ? body : `${body.slice(0, FOLD)}…`;
  return (
    <AppShell>
      <article className="disclosure-page">
        <FormAlert error={error} />
        {doc && (
          <>
            <header className="panel disclosure-head">
              <p className="muted-note">
                {[doc.companyName, filedOn(doc.publishedAt, doc.source)].filter(Boolean).join(' · ')}
              </p>
              <h1 className="disclosure-title">{doc.title}</h1>
              <ul className="peer-list" aria-label="관련 종목">
                {doc.stocks.map((stock) => {
                  const href = stockHref(stock);
                  return <li key={stock.symbol}>{href ? <Link href={href}>{stockLabel(stock)}</Link> : <span>{stockLabel(stock)}</span>}</li>;
                })}
              </ul>
            </header>
            <section className="panel" aria-label="내용">
              {body ? (
                <p className="disclosure-body">{shown}</p>
              ) : (
                <p className="muted-note">
                  {doc.textShown ? '큰 보고서라 내용은 원문에서 볼 수 있어요' : `내용은 ${sourceName(doc.source)} 원문에서 볼 수 있어요`}
                </p>
              )}
              {!open && body.length > FOLD && (
                <button type="button" className="text-button" onClick={() => setOpen(true)}>내용 모두 보기</button>
              )}
              <a className="source-link" href={doc.url} target="_blank" rel="noopener noreferrer">
                {sourceName(doc.source)}에서 원문 보기
                <ExternalLink aria-hidden="true" />
              </a>
              <p className="muted-note">출처: {sourceName(doc.source)}{body ? ' · 받은 그대로의 글이에요' : ''}</p>
            </section>
          </>
        )}
      </article>
    </AppShell>
  );
}
