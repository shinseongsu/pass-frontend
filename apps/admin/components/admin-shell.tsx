import Link from 'next/link';
import { OperatorMenu } from './operator-menu';
import { SidebarNav } from './sidebar-nav';
import * as styles from '@/styles/shell.css';

/** Menu on the left, the chosen area on the right. The name leads back to the overview. */
export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <Link href="/" className={styles.brand}>
          pass <span className={styles.brandNote}>관리자</span>
        </Link>
        <SidebarNav />
        <OperatorMenu />
      </aside>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
