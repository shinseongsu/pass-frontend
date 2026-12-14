'use client';
import { AuditPanel } from './panels/audit-panel';
import { BrokersPanel } from './panels/brokers-panel';
import { CorporateActionsPanel } from './panels/corporate-actions-panel';
import { InsightPanel } from './panels/insight-panel';
import { InstrumentsPanel } from './panels/instruments-panel';
import { KillSwitchPanel } from './panels/kill-switch-panel';
import { KisBalancePanel } from './panels/kis-balance-panel';
import { LedgerHoldsPanel } from './panels/ledger-holds-panel';
import { LimitsPanel } from './panels/limits-panel';
import { LinksPanel } from './panels/links-panel';
import { MarketPanel } from './panels/market-panel';
import { StrategiesPanel } from './panels/strategies-panel';
import { StrategyRunsPanel } from './panels/strategy-runs-panel';
import { TracesPanel } from './panels/traces-panel';
import { UnknownOrdersPanel } from './panels/unknown-orders-panel';
import * as styles from '@/styles/panel.css';

const panels: Record<string, () => React.ReactNode> = {
  emergency: () => <KillSwitchPanel />,
  limits: () => <LimitsPanel />,
  orders: () => (
    <>
      <UnknownOrdersPanel />
      <LedgerHoldsPanel />
    </>
  ),
  brokers: () => (
    <>
      <BrokersPanel />
      <KisBalancePanel />
    </>
  ),
  market: () => <MarketPanel />,
  instruments: () => <InstrumentsPanel />,
  strategies: () => (
    <>
      <StrategiesPanel />
      <StrategyRunsPanel />
    </>
  ),
  rights: () => <CorporateActionsPanel />,
  insight: () => <InsightPanel />,
  traces: () => <TracesPanel />,
  stats: () => <LinksPanel />,
  audit: () => <AuditPanel />,
};

/** The live panels of one admin area (they call /admin/v1 after the operator check). */
export function SectionPanels({ slug }: { slug: string }) {
  const panel = panels[slug];
  return panel ? <div className={styles.stack}>{panel()}</div> : null;
}
