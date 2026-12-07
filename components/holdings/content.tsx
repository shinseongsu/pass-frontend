'use client';
import { LockKeyhole, Search, Inbox, LoaderCircle } from 'lucide-react';
import { useDashboard } from '@/hooks/use-dashboard';
import { HoldingRow, HoldingMobile } from './holding-items';

export function HoldingsContent() {
  const { data, busy, holdings, visible, setQuery, setFilter } = useDashboard();
  return (
    <>
      {busy && !data ? (
        <div className="loading-state" role="status">
          <LoaderCircle className="spinning" size={25} />
          <strong>계좌 정보를 불러오고 있어요</strong>
          <p>선택한 환경의 잔고를 조회하고 있습니다.</p>
          <div className="skeleton-rows">
            {[1, 2, 3].map((i) => (
              <div className="skeleton" key={i} />
            ))}
          </div>
        </div>
      ) : !data ? (
        <div className="empty-state">
          <span className="empty-icon">
            <LockKeyhole size={26} />
          </span>
          <strong>계좌 연결을 확인해 주세요</strong>
          <p>연결 후 보유 종목을 조회할 수 있습니다.</p>
        </div>
      ) : visible.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">
            {holdings.length ? <Search size={26} /> : <Inbox size={26} />}
          </span>
          <strong>
            {holdings.length ? '조건에 맞는 종목이 없어요' : '아직 보유한 종목이 없어요'}
          </strong>
          <p>
            {holdings.length
              ? '다른 검색어나 필터로 다시 확인해 보세요.'
              : '선택한 환경의 보유 종목이 여기에 표시됩니다.'}
          </p>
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
      ) : (
        <>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>종목</th>
                  <th>보유수량</th>
                  <th>매입평균가</th>
                  <th>현재가</th>
                  <th>평가금액</th>
                  <th>평가손익</th>
                  <th>수익률</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((item) => (
                  <HoldingRow key={item.id} item={item} />
                ))}
              </tbody>
            </table>
          </div>
          <div className="mobile-holdings">
            {visible.map((item) => (
              <HoldingMobile key={item.id} item={item} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
