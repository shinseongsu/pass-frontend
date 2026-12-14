'use client';
import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { ListRow, SymbolMark } from '@pass/ds-web';
import { searchInstruments, type ApiError, type InstrumentHit } from '@pass/api-client';
import { FormAlert } from '@/components/auth/fields';
import { AppShell } from '@/components/layout/app-shell';
import Link from 'next/link';
import { EmptyState } from '@/components/illust/empty-state';
import { DisclosureRanking } from './disclosure-ranking';
import { DisclosureResults } from './disclosure-results';
import { MarketStatus } from './market-status';

const typeText: Record<string, string> = { STOCK: '주식', ETF: 'ETF', ETN: 'ETN' };

/** Search every instrument by code, Korean or English name, or Korean initials (ㅅㅅㅈㅈ). A result opens its screen. */
export function InstrumentFinder() {
  const [query, setQuery] = useState('');
  const [hits, setHits] = useState<InstrumentHit[]>([]);
  const [degraded, setDegraded] = useState(false);
  // Disclosures found for the same words: then "no stock" is one quiet line, not the big empty picture.
  const [docCount, setDocCount] = useState(0);
  const [error, setError] = useState<ApiError | null>(null);
  const trimmed = query.trim();

  useEffect(() => {
    if (!trimmed) return;
    const controller = new AbortController();
    // Wait for a short pause in typing so every key press does not become a request.
    const timer = setTimeout(() => {
      void searchInstruments(trimmed, { signal: controller.signal }).then((result) => {
        if (controller.signal.aborted) return;
        if (!result.ok) return setError(result.error);
        setError(null);
        setHits(result.data.hits);
        setDegraded(result.data.degraded);
      });
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [trimmed]);

  const shown = trimmed ? hits : [];
  return (
    <AppShell>
      <div className="finder-column">
        <h1 className="sr-only">종목 찾기</h1>
        <label className="finder-search">
          <Search aria-hidden="true" />
          <input
            type="search"
            aria-label="종목 검색"
            placeholder="종목명, 코드, 초성, 공시 내용으로 찾기"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoFocus
          />
        </label>
        <FormAlert error={error} info={degraded && shown.length > 0 ? '지금은 이름 앞부분으로만 찾을 수 있어요' : null} />
        <div className="two-col">
          <div className="finder-main">
            <section className="panel" aria-label="찾은 종목">
              {!trimmed && <EmptyState art="search" title="찾고 싶은 종목의 이름이나 코드를 입력해 주세요" compact />}
              <ul className="row-list" aria-label="검색 결과">
                {shown.map((hit) => (
                  <li key={hit.instrumentId}>
                    <ListRow
                      as={Link}
                      href={`/instruments/${encodeURIComponent(hit.exchange)}/${encodeURIComponent(hit.symbol)}`}
                      leading={<SymbolMark name={hit.nameKo} symbol={hit.symbol} />}
                      title={hit.nameKo}
                      subtitle={`${hit.symbol} · ${hit.exchange}${hit.type !== 'STOCK' ? ` · ${typeText[hit.type] ?? hit.type}` : ''}`}
                    />
                  </li>
                ))}
              </ul>
              {trimmed && shown.length === 0 && !error && docCount === 0 && (
                <EmptyState art="search" title="찾는 종목이 없어요 · 이름이나 코드를 다시 확인해 주세요" compact />
              )}
              {trimmed && shown.length === 0 && !error && docCount > 0 && <p className="muted-note">이름이 맞는 종목은 없어요</p>}
            </section>
            {trimmed ? <DisclosureResults query={trimmed} onCount={setDocCount} /> : <DisclosureRanking />}
          </div>
          <MarketStatus />
        </div>
      </div>
    </AppShell>
  );
}
