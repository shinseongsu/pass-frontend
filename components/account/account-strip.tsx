'use client';
import { Landmark } from 'lucide-react';
import { useDashboard } from '@/hooks/use-dashboard';

export function AccountStrip() {
  const { selected } = useDashboard();
  return (
    <>
      <div className="account-strip">
        <div className="account-strip-title">
          <Landmark size={18} />
          <strong>한국투자증권</strong>
        </div>
        <span className="currency-label">
          {selected.currency === 'USD' ? '미국 달러 · USD' : '원화 · KRW'} 기준
        </span>
      </div>
    </>
  );
}
