'use client';
import { useState } from 'react';
import Link from 'next/link';
import { CalendarClock, FileText } from 'lucide-react';
import { ListRow } from '@pass/ds-web';
import { useStockGraph } from '@/hooks/use-stock-graph';
import { actionLine, filedOn, stockHref } from '@/lib/insight-text';

type Props = { market: string; symbol: string };

/**
 * 공시 (07 C6): this stock's recent disclosures, its coming dividends and splits, and companies in the same industry. Public
 * filings only, the same for everyone. Hidden while loading; one quiet line when nothing is collected or insight is down.
 */
export function StockDisclosures({ market, symbol }: Props) {
  const { status, graph } = useStockGraph(market, symbol);
  const [all, setAll] = useState(false);
  if (status === 'loading') return null;
  if (!graph) {
    return (
      <section className="panel" aria-label="공시">
        <h2 className="section-title">공시</h2>
        <p className="muted-note">{status === 'none' ? '아직 모은 공시가 없어요' : '공시를 불러오지 못했어요 · 잠시 뒤 다시 열어 주세요'}</p>
      </section>
    );
  }
  const docs = all ? graph.documents : graph.documents.slice(0, 5);
  const actions = graph.corporateActions.slice(0, 3);
  return (
    <section className="panel" aria-label="공시">
      <div className="panel-head">
        <h2 className="section-title">공시</h2>
        {graph.company && <span className="muted-note">{graph.company.name}</span>}
      </div>
      {actions.length > 0 && <h3 className="group-title">배당·분할 일정</h3>}
      {actions.length > 0 && (
        <ul className="row-list" aria-label="배당·분할 일정">
          {actions.map((action) => {
            const line = actionLine(action);
            return (
              <li key={action.actionId}>
                <ListRow leading={<span className="icon-tile" aria-hidden="true"><CalendarClock /></span>}
                  title={line.title} subtitle={line.detail} />
              </li>
            );
          })}
        </ul>
      )}
      {actions.length > 0 && docs.length > 0 && <h3 className="group-title">최근 공시</h3>}
      {docs.length === 0 ? (
        <p className="muted-note">최근 공시가 없어요</p>
      ) : (
        <ul className="row-list" aria-label="최근 공시">
          {docs.map((doc) => (
            <li key={doc.docId}>
              <ListRow as={Link} href={`/disclosures/${encodeURIComponent(doc.docId)}`}
                leading={<span className="icon-tile" aria-hidden="true"><FileText /></span>}
                title={doc.title} subtitle={filedOn(doc.publishedAt, doc.docId)} />
            </li>
          ))}
        </ul>
      )}
      {!all && graph.documents.length > 5 && (
        <button type="button" className="text-button" onClick={() => setAll(true)}>공시 더 보기</button>
      )}
      {graph.peers.length > 0 && (
        <div className="peer-line">
          <span className="muted-note">같은 업종</span>
          <ul className="peer-list" aria-label="같은 업종 종목">
            {graph.peers.map((peer) => {
              const href = stockHref(peer);
              const label = peer.name ?? peer.symbol;
              return <li key={`${peer.market}:${peer.symbol}`}>{href ? <Link href={href}>{label}</Link> : <span>{label}</span>}</li>;
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
