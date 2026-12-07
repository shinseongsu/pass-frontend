'use client';
import { useDashboard } from '@/hooks/use-dashboard';
import { HoldingsHeading } from './heading';
import { HoldingsToolbar } from './toolbar';
import { HoldingsContent } from './content';

export function Holdings() {
  const { data, visible } = useDashboard();
  return (
    <>
      <section className="holdings-section" aria-label="보유 종목">
        <HoldingsHeading />
        {data && <HoldingsToolbar />}
        <HoldingsContent />
        {data && (
          <div className="table-footer">
            <span>주문 가능 수량은 조회 시점 기준입니다.</span>
            <span>총 {visible.length}개 항목</span>
          </div>
        )}
      </section>
    </>
  );
}
