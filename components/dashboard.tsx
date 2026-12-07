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
        <Holdings />
        <AccountNotes />
      </main>
      <HelpDialog />
    </div>
  );
}
