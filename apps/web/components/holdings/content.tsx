'use client';
import { useDashboard } from '@/hooks/use-dashboard';
import { HoldingRow, HoldingMobile } from './holding-items';

/** Loading, not connected, nothing matching, nothing held, or the list: each said once, in words. */
export function HoldingsContent() {
  const { data, busy, holdings, visible, setQuery, setFilter } = useDashboard();
  if (busy && !data)
    return (
      <div className="list-state" role="status">
        <strong>계좌 정보를 불러오고 있어요</strong>
        <div className="skeleton-rows" aria-hidden="true">
          {[1, 2, 3].map((i) => (
            <div className="skeleton" key={i} />
          ))}
        </div>
      </div>
    );
  if (!data)
    return (
      <div className="list-state">
        <strong>계좌 연결을 확인해 주세요</strong>
        <p>연결되면 보유 종목이 여기에 보입니다.</p>
      </div>
    );
  if (visible.length === 0)
    return (
      <div className="list-state">
        <strong>{holdings.length ? '조건에 맞는 종목이 없어요' : '아직 보유한 종목이 없어요'}</strong>
        {holdings.length > 0 && (
          <button
            className="text-button"
            onClick={() => {
              setQuery('');
              setFilter('all');
            }}
          >
            검색 조건 초기화
          </button>
        )}
      </div>
    );
  return (
    <>
      <div className="table-scroll">
        <table className="holdings-table">
          <thead>
            <tr>
              <th>종목</th>
              <th>보유수량</th>
              <th>평균단가</th>
              <th>현재가</th>
              <th>평가금액</th>
              <th>평가손익</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((item) => (
              <HoldingRow key={item.id} item={item} />
            ))}
          </tbody>
        </table>
      </div>
      <ul className="mobile-holdings" aria-label="보유 종목 목록">
        {visible.map((item) => (
          <HoldingMobile key={item.id} item={item} />
        ))}
      </ul>
    </>
  );
}
