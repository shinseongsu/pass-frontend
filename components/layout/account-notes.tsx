'use client';
import { useDashboard } from '@/hooks/use-dashboard';
import { Info, ShieldCheck } from 'lucide-react';

export function AccountNotes() {
  const { data } = useDashboard();
  return (
    <footer className="account-notes">
      <section className="account-info-card">
        <Info />
        <div>
          <h3>계좌 조회 안내</h3>
          {(
            data?.notices ?? [
              '선택한 투자 환경의 계좌를 조회합니다. 금액은 실시간으로 갱신되지 않습니다.',
            ]
          ).map((notice) => (
            <p key={notice}>{notice}</p>
          ))}
        </div>
      </section>
      <section className="account-info-card safety">
        <ShieldCheck />
        <div>
          <h3>계좌 확인 전용</h3>
          <p>계좌 조회만 제공하며 주문은 실행하지 않습니다.</p>
          <p>조회 정보는 새로고침으로 업데이트할 수 있습니다.</p>
        </div>
      </section>
    </footer>
  );
}
