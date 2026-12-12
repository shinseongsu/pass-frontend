'use client';
import { useAccount } from '@/hooks/use-account';
import { AppShell } from './layout/app-shell';
import { AccountHeading } from './account/heading';
import { ErrorBanner } from './account/error-banner';
import { AccountSummary } from './account/summary';
import { Holdings } from './holdings/holdings';
import { HoldingDetailPanel, HoldingSheet } from './holdings/detail-panel';
import { HoldingAllocation } from './holdings/allocation';

/** The securities-company account: environment, the totals, then the holdings with one selected stock beside them. */
export default function Dashboard() {
  useAccount();
  return (
    <AppShell>
      <h1 className="sr-only">증권사 계좌</h1>
      <AccountHeading />
      <ErrorBanner />
      <AccountSummary />
      <div className="account-workspace">
        <Holdings />
        <aside className="account-inspector">
          <HoldingDetailPanel />
          <HoldingAllocation />
        </aside>
      </div>
      <HoldingSheet />
    </AppShell>
  );
}
