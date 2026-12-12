'use client';
import { useRef } from 'react';
import { Search, X } from 'lucide-react';
import type { HoldingSort } from '@pass/state';
import { useDashboard } from '@/hooks/use-dashboard';
import { useSearchShortcut } from '@/hooks/use-search-shortcut';

/** One filter row (with counts), one sort and one search for the holdings. `/` jumps to the search. */
export function HoldingsToolbar() {
  const { query, setQuery, filter, setFilter, data, holdings, sort, setSort } = useDashboard();
  const search = useRef<HTMLInputElement>(null);
  useSearchShortcut(() => search.current?.focus());
  const filters = [
    ['all', '전체', holdings.length],
    ['profit', '수익', holdings.filter((item) => Number(item.profit) > 0).length],
    ['loss', '손실', holdings.filter((item) => Number(item.profit) < 0).length],
  ] as const;
  return (
    <div className="table-toolbar">
      <div className="filter-tabs" role="group" aria-label="종목 필터">
        {filters.map(([id, label, count]) => (
          <button
            key={id}
            disabled={!data}
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
          >
            {label} {data ? count : ''}
          </button>
        ))}
      </div>
      <select
        aria-label="종목 정렬"
        value={sort}
        disabled={!data}
        onChange={(event) => setSort(event.target.value as HoldingSort)}
      >
        <option value="default">기본순</option>
        <option value="valuation">평가금액 높은순</option>
        <option value="profit">평가손익 높은순</option>
        <option value="profitRate">수익률 높은순</option>
      </select>
      <label className="search-input">
        <Search size={16} aria-hidden="true" />
        <input
          ref={search}
          aria-label="종목 검색"
          aria-keyshortcuts="/"
          disabled={!data}
          placeholder="종목명, 코드, 초성"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        {query && (
          <button aria-label="검색어 지우기" onClick={() => setQuery('')}>
            <X size={14} />
          </button>
        )}
      </label>
    </div>
  );
}
