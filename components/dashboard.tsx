'use client';
import { useAccount } from '@/hooks/use-account';
import { Header } from './layout/header';
import { Sidebar } from './layout/sidebar';
import { AccountHeading } from './account/heading';
import { AccountStrip } from './account/account-strip';
import { ErrorBanner } from './account/error-banner';
import { SummaryGrid } from './summary/summary-grid';
import { Holdings } from './holdings/holdings';
import { AccountNotes } from './layout/account-notes';
import { HelpDialog } from './layout/help-dialog';
import { QuickSearch } from './layout/quick-search';
import { HoldingDetailPanel, HoldingSheet } from './holdings/detail-panel';
import { HoldingAllocation } from './holdings/allocation';
import { PortfolioFilters } from './holdings/portfolio-filters';
export default function Dashboard() {
  useAccount();
  return (
    <div className="app-shell">
      <Header />
      <Sidebar />
      <main className="main-content">
        <AccountHeading />
        <AccountStrip />
        <ErrorBanner />
        <SummaryGrid />
        <PortfolioFilters />
        <div className="account-workspace">
          <div className="account-content-column">
            <Holdings />
            <AccountNotes />
          </div>
          <aside className="account-inspector">
            <HoldingDetailPanel />
            <HoldingAllocation />
          </aside>
        </div>
      </main>
      <HelpDialog />
      <QuickSearch />
      <HoldingSheet />
    </div>
  );
}
