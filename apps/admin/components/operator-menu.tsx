'use client';
import { useRouter } from 'next/navigation';
import { LogOut, UserRound } from 'lucide-react';
import { operatorLogout } from '@pass/api-client';
import { useOperator } from './operator-gate';
import * as styles from '@/styles/shell.css';

/** Who is operating right now, and the way out. */
export function OperatorMenu() {
  const session = useOperator();
  const router = useRouter();
  if (!session) return null;

  const signOut = async () => {
    await operatorLogout();
    router.replace('/login?notice=signed-out');
  };

  return (
    <div className={styles.operator}>
      <UserRound aria-hidden />
      <span className={styles.operatorName}>{session.operator.displayName}</span>
      <button type="button" className={styles.logout} onClick={signOut}>
        <LogOut aria-hidden /> 로그아웃
      </button>
    </div>
  );
}
