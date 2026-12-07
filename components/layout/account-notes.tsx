'use client';
import { useDashboard } from '@/hooks/use-dashboard';

export function AccountNotes() {
  const { data } = useDashboard();
  return (
    <footer className="account-notes">
      <h3>조회 기준</h3>
      {(
        data?.notices ?? [
          '선택한 투자 환경의 계좌를 조회합니다. 금액은 실시간으로 갱신되지 않습니다.',
        ]
      ).map((notice) => (
        <p key={notice}>{notice}</p>
      ))}
      <p>계좌 조회만 제공하며 주문은 실행하지 않습니다.</p>
    </footer>
  );
}
