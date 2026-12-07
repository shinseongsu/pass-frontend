'use client';
import { useEffect, useState } from 'react';
import { useSearchShortcut } from '@/hooks/use-search-shortcut';
import { overlay } from 'overlay-kit';
import { Search, X, CornerDownLeft } from 'lucide-react';
import { matchesHolding } from '@/lib/search';
import { useDashboard } from '@/hooks/use-dashboard';
import { useHoldingSelection } from '@/hooks/use-holding-selection';
import { useModalDialog } from '@/hooks/use-modal-dialog';
import { HoldingSymbol } from '@/components/holdings/symbol';
import { formatMoney, formatRate, tone } from '@/lib/format';
import type { Holding } from '@/lib/account';

export function openQuickSearch() {
  overlay.open(({ unmount }) => <QuickSearchDialog onClose={unmount} />, {
    overlayId: 'pass-holding-search',
  });
}

export function QuickSearch() {
  useSearchShortcut(openQuickSearch);
  return null;
}

function QuickSearchDialog({ onClose }: { onClose: () => void }) {
  const { holdings, data, setFilter, setQuery: setTableQuery } = useDashboard();
  const { selectHolding } = useHoldingSelection();
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const dialog = useModalDialog(true);
  const matches = holdings.filter((item) => matchesHolding(item, query));
  useEffect(() => {
    dialog.current?.querySelector(`#quick-result-${cursor}`)?.scrollIntoView({ block: 'nearest' });
  }, [cursor, query, dialog]);
  const choose = (item: Holding) => {
    setFilter('all');
    setTableQuery('');
    selectHolding(item.id);
    onClose();
  };
  return (
    <dialog
      ref={dialog}
      className="quick-search-dialog"
      aria-label="보유 종목 빠른 검색"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="quick-search-inner">
        <div className="quick-search-field">
          <Search />
          <input
            role="combobox"
            aria-label="보유 종목 빠른 검색"
            aria-expanded={matches.length > 0}
            aria-controls="quick-results"
            aria-autocomplete="list"
            aria-activedescendant={matches[cursor] ? `quick-result-${cursor}` : undefined}
            placeholder="보유 종목명 또는 코드 검색"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setCursor(0);
            }}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return;
              if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                if (matches.length)
                  setCursor(
                    (index) =>
                      (index + (event.key === 'ArrowDown' ? 1 : matches.length - 1)) %
                      matches.length,
                  );
              } else if (event.key === 'Enter' && matches[cursor]) {
                event.preventDefault();
                choose(matches[cursor]);
              }
            }}
          />
          <button className="icon-button" aria-label="빠른 검색 닫기" onClick={onClose}>
            <X />
          </button>
        </div>
        <div className="quick-results-heading">
          내 보유 종목 <span>{data ? matches.length : '조회 전'}</span>
        </div>
        <div
          id="quick-results"
          role="listbox"
          aria-label="빠른 검색 결과"
          className="quick-results"
        >
          {matches.map((item, index) => (
            <button
              role="option"
              tabIndex={-1}
              aria-selected={cursor === index}
              id={`quick-result-${index}`}
              key={item.id}
              onClick={() => choose(item)}
            >
              <HoldingSymbol item={item} />
              <span className="quick-result-name">
                <strong>{item.name}</strong>
                <span>
                  {item.symbol} · {item.exchange}
                </span>
              </span>
              <span className="quick-result-price">
                {formatMoney(item.currentPrice, item.currency)}
                <span className={tone(item.profitRate)}>
                  내 수익률 {formatRate(item.profitRate)}
                </span>
              </span>
            </button>
          ))}
        </div>
        {!matches.length && (
          <p className="quick-search-empty">
            {data ? '검색 결과가 없습니다.' : '계좌를 조회한 뒤 보유 종목을 검색할 수 있습니다.'}
          </p>
        )}
        <footer className="quick-search-footer">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> 이동
          </span>
          <span>
            <CornerDownLeft /> 상세 보기
          </span>
          <span>
            <kbd>Esc</kbd> 닫기
          </span>
        </footer>
      </div>
    </dialog>
  );
}
