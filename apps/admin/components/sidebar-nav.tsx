'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Activity,
  BarChart3,
  CalendarClock,
  Database,
  FileText,
  Gauge,
  Inbox,
  ListChecks,
  ReceiptText,
  PlugZap,
  ScrollText,
  Search,
  ShieldAlert,
  UserSearch,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { sections } from '@/lib/sections';
import * as styles from '@/styles/shell.css';

const icons: Record<string, LucideIcon> = {
  members: UserSearch,
  'order-lookup': ReceiptText,
  emergency: ShieldAlert,
  limits: Gauge,
  orders: ListChecks,
  brokers: PlugZap,
  market: Activity,
  instruments: Database,
  strategies: Workflow,
  rights: CalendarClock,
  insight: FileText,
  messages: Inbox,
  traces: Search,
  stats: BarChart3,
  audit: ScrollText,
};
// The overview is reached through the product name, so the menu lists only the areas.
const items = sections.map((item) => ({
  href: `/${item.slug}`,
  label: item.label,
  Icon: icons[item.slug],
}));

export function SidebarNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="관리 메뉴">
      <ul className={styles.nav}>
        {items.map(({ href, label, Icon }) => {
          const current = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current ? 'page' : undefined}
                className={`${styles.link} ${current ? styles.active : ''}`}
              >
                <Icon aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
