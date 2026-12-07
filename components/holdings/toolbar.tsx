'use client';
import { Search, X } from 'lucide-react';
import { useDashboard } from '@/hooks/use-dashboard';
import type { HoldingSort } from '@/state/holding-atoms';

export function HoldingsToolbar() {
  const { query, setQuery, filter, setFilter, data, sort, setSort } = useDashboard();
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
              disabled={!data}
              aria-pressed={filter === id}
              className={filter === id ? 'active' : ''}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="holdings-tools">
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
            <Search size={16} />
            <input
              aria-label="종목 검색"
              disabled={!data}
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
      </div>
    </>
  );
}
