'use client';
import { useDashboard } from '@/hooks/use-dashboard';
import { HoldingsToolbar } from './toolbar';
import { HoldingsContent } from './content';

/** Holdings list with its filters, and the broker's own notices (for example which exchange the prices are from). */
export function Holdings() {
  const { data } = useDashboard();
  return (
    <section className="holdings-section" aria-label="보유 종목">
      <div className="holdings-heading">
        <h2 className="section-title">보유 종목</h2>
        <HoldingsToolbar />
      </div>
      <HoldingsContent />
      {data?.notices.map((notice) => (
        <p key={notice} className="muted-note">
          {notice}
        </p>
      ))}
    </section>
  );
}
