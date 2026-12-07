'use client';
import { useDashboard } from '@/hooks/use-dashboard';
import { time } from '@/lib/format';

export function HoldingsHeading() {
  const { state, data, busy, holdings } = useDashboard();
  return (
    <>
      <div className="holdings-heading">
        <div>
          <h2>
            보유 종목 {data && <span className="count-badge">{holdings.length}</span>}
          </h2>
        </div>
        <span className="updated-at" role="status">
          {state.phase === 'refreshing'
            ? '최신 정보를 확인하고 있어요'
            : data
              ? `${time(data.updatedAt)} 조회 · 한국시간`
              : busy
                ? '계좌 정보를 불러오는 중'
                : '조회 전'}
        </span>
      </div>
    </>
  );
}
