import { AdminShell } from '@/components/admin-shell';
import { OperatorGate } from '@/components/operator-gate';

/** Every console page needs an operator login; /login is outside this group. */
export default function ConsoleLayout({ children }: { children: React.ReactNode }) {
  return (
    <OperatorGate>
      <AdminShell>{children}</AdminShell>
    </OperatorGate>
  );
}
