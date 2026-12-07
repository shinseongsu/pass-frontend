'use client';
import { ChevronRight, RefreshCw } from 'lucide-react';
import { useDashboard } from '@/hooks/use-dashboard';
import { Button } from '@/components/ui/button';

export function AccountHeading() {
  const { selected, state, busy, setVersion } = useDashboard();
  return (
    <>
      <div className="breadcrumb">
        내 투자 <ChevronRight />
        <span>계좌 확인</span>
      </div>
      <div className="page-heading">
        <div>
          <h1>계좌 확인</h1>
          <p>
            {selected.market === 'US' ? '미국주식' : '국내주식'} ·{' '}
            {selected.live ? '실투자' : '모의투자'}
          </p>
        </div>
        <div className="heading-actions">
          <span className={`mode-badge ${selected.live ? 'live' : ''}`}>
            {selected.live ? '실투자 계좌' : '모의투자 계좌'}
          </span>
          <Button
            variant="secondary"
            className="refresh-button"
            disabled={busy}
            onClick={() => setVersion((value) => value + 1)}
          >
            <RefreshCw size={16} className={busy ? 'spinning' : ''} />
            {state.phase === 'refreshing' ? '새로고침 중' : '새로고침'}
          </Button>
        </div>
      </div>
    </>
  );
}
