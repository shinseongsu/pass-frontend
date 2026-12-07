'use client';
import { Search, X } from 'lucide-react';
import { useDashboard } from '@/hooks/use-dashboard';

export function HoldingsToolbar() {
  const { query, setQuery, filter, setFilter } = useDashboard();
  return (
    <>
      <div className="table-toolbar">
        <div className="filter-tabs" role="group" aria-label="종목 필터">
          {[
            ['all', '전체'],
            ['profit', '수익 종목'],
            ['loss', '손실 종목'],
          ].map(([id, label]) => (
            <button
              key={id}
              aria-pressed={filter === id}
              className={filter === id ? 'active' : ''}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="search-input">
          <Search size={16} />
          <input
            aria-label="종목 검색"
            placeholder="종목명 또는 코드"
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
    </>
  );
}
