'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ListRow } from '@pass/ds-web';
import { searchDisclosures, type Disclosure } from '@pass/api-client';
import { filedOn, sourceName, stockLabel } from '@/lib/insight-text';

type Found = { query: string; items: Disclosure[]; degraded: boolean; failed: boolean };

/**
 * 공시 검색 (07 C6 search, BM25): the same words as the stock search find disclosures too, Korean and English. Rows open the
 * disclosure; the matching part of the text sits under the title. Hidden until there is something to show.
 */
export function DisclosureResults({ query, onCount }: { query: string; onCount?: (count: number) => void }) {
  const [found, setFound] = useState<Found | null>(null);
  useEffect(() => {
    if (query.length < 2) return;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      void searchDisclosures(query, { signal: controller.signal }).then((answer) => {
        if (controller.signal.aborted) return;
        if (answer.ok) setFound({ query, items: answer.data.items, degraded: answer.data.degraded, failed: false });
        else setFound({ query, items: [], degraded: false, failed: true });
      });
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const current = found?.query === query ? found : null;
  const count = current?.items.length ?? 0;
  useEffect(() => onCount?.(count), [count, onCount]);
  if (query.length < 2 || !current) return null;
  if (current.failed) return <p className="muted-note">공시는 지금 찾을 수 없어요 · 잠시 뒤 다시 찾아 주세요</p>;
  if (current.items.length === 0) return null;
  return (
    <section className="panel" aria-label="공시 검색 결과">
      <div className="panel-head">
        <h2 className="section-title">공시</h2>
        {current.degraded && <span className="muted-note">지금은 제목으로만 찾았어요</span>}
      </div>
      <ul className="row-list">
        {current.items.map((doc) => (
          <li key={doc.docId}>
            <ListRow
              as={Link}
              href={`/disclosures/${encodeURIComponent(doc.docId)}`}
              title={doc.title}
              subtitle={
                <>
                  {[doc.stocks.map(stockLabel).join(', '), filedOn(doc.publishedAt, doc.source), sourceName(doc.source)].filter(Boolean).join(' · ')}
                  {doc.snippet && <span className="disclosure-snippet">{doc.snippet}</span>}
                </>
              }
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
